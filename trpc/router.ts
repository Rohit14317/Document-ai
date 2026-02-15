import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { router, publicProcedure, privateProcedure } from "./trpc";
import { TRPCError } from "@trpc/server";
import { db } from "../app/lib/db";
import { z } from "zod";
import { UTApi } from "uploadthing/server";
import { INFINITE_QUERY_LIMIT } from "../config/Infinte-query";
import { absoluteUrl } from "../app/lib/utils";
import { getUserSubscriptionPlan } from "../app/lib/strip";
import { index } from "../app/lib/pinecone";

export const appRouter = router({
  authCallback: publicProcedure.mutation(async () => {
    const { getUser } = getKindeServerSession();
    const user = await getUser();

    if (!user?.id || !user?.email) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "User is not authenticated",
      });
    }

    const dbUser = await db.user.findFirst({
      where: { id: user.id },
    });

    if (!dbUser) {
      await db.user.create({
        data: {
          id: user.id,
          email: user.email,
        },
      });
    }

    return { success: true };
  }),
  getFile: privateProcedure
    .input(z.object({ key: z.string() }))
    .mutation(async ({ ctx, input }) => {
     const userId = ctx.id;

      const file = await db.file.findFirst({
        where: {
          key: input.key,
          userId,
        },
      })

      if (!file) throw new TRPCError({ code: 'NOT_FOUND' })

      return file
    }),

  getUserFiles: privateProcedure.query(async ({ ctx }) => {
    return db.file.findMany({
      where: { userId: ctx.id },
    });
  }),

  deleteFile: privateProcedure
  .input(z.object({ id: z.string() }))
  .mutation(async ({ ctx, input }) => {
    const userId = ctx.id;

    const file = await db.file.findFirst({
      where: { id: input.id, userId },
    });

    // If already deleted, treat as success (idempotent)
    if (!file) {
      return { success: true };
    }

    // -----------------------------
    // 1️⃣ HARD DB DELETE (AUTHORITATIVE)
    // -----------------------------
    const chunkIds = (
      await db.documentChunk.findMany({
        where: { fileId: file.id },
        select: { id: true },
      })
    ).map(c => c.id);

  // 3️⃣ SAFE DB CLEANUP (SELF-RELATION AWARE)

try {
  await db.$transaction(async (tx) => {
    // 1️⃣ Delete chunk enrichments FIRST
    const chunkIds = (
      await tx.documentChunk.findMany({
        where: { fileId: file.id },
        select: { id: true },
      })
    ).map(c => c.id);

    if (chunkIds.length) {
      await tx.chunkEnrichment.deleteMany({
        where: { chunkId: { in: chunkIds } },
      });
    }

    // 2️⃣ Delete knowledge graph + sections + messages
    await tx.knowledgeNode.deleteMany({ where: { fileId: file.id } });
    await tx.section.deleteMany({ where: { fileId: file.id } });
    await tx.message.deleteMany({ where: { fileId: file.id } });

    // 3️⃣ DELETE CHILD CHUNKS FIRST (CRITICAL)
    await tx.documentChunk.deleteMany({
      where: {
        fileId: file.id,
        parentId: { not: null },
      },
    });

    // 4️⃣ DELETE PARENT CHUNKS
    await tx.documentChunk.deleteMany({
      where: {
        fileId: file.id,
        parentId: null,
      },
    });

    // 5️⃣ DELETE FILE LAST
    await tx.file.delete({
      where: { id: file.id },
    });
  });
} catch (dbErr) {
  console.error("DB delete failed:", dbErr);
  throw new TRPCError({
    code: "INTERNAL_SERVER_ERROR",
    message: "Failed to delete file",
  });
}


    // -----------------------------
    // 2️⃣ EXTERNAL CLEANUP (BEST EFFORT, NEVER THROW)
    // -----------------------------

    // Pinecone
    (async () => {
      try {
        const ns = index.namespace(file.key) as any;
        if (ns?.deleteAll) await ns.deleteAll();
      } catch (e) {
        console.warn("Pinecone cleanup failed (ignored):", e);
      }
    })();

    // UploadThing
    (async () => {
      try {
        const utapi = new UTApi();
        await utapi.deleteFiles(file.key);
      } catch (e) {
        console.warn("UploadThing cleanup failed (ignored):", e);
      }
    })();

    return { success: true };
  }),



  createStripeSession: privateProcedure.mutation(async ({ ctx }) => {
    const userId = ctx.id;
    const billingUrl = absoluteUrl("/dashboard/billing");

    if (!userId) throw new TRPCError({ code: "UNAUTHORIZED" });

    const dbUser = await db.user.findFirst({
      where: { id: userId },
    });

    if (!dbUser) throw new TRPCError({ code: "UNAUTHORIZED" });

    const subscriptionPlan = await getUserSubscriptionPlan();

    // TODO: Implement Stripe checkout logic
    return { url: "" };
  }),

  getFileUpload: privateProcedure
    .input(z.object({ fileid: z.string() }))
    .query(async ({ ctx, input }) => {
      const file = await db.file.findFirst({
        where: {
          id: input.fileid,
          userId: ctx.id,
        },
      });

      if (!file) return { status: "PENDING" as const };

      return { status: file.uploadStatus };
    }),

  getFileMessages: privateProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).nullish(),
        cursor: z.string().nullish(),
        fileId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { fileId, cursor } = input;
      const limit = input.limit ?? INFINITE_QUERY_LIMIT;

      const file = await db.file.findFirst({
        where: { id: fileId, userId: ctx.id },
      });

      if (!file) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "File not found",
        });
      }

      const messages = await db.message.findMany({
        take: limit + 1,
        where: { fileId },
        orderBy: { createdAt: "desc" },
        cursor: cursor ? { id: cursor } : undefined,
        select: {
          id: true,
          text: true,
          isUserMessage: true,
          createdAt: true,
        },
      });

      let nextCursor: string | undefined;
      if (messages.length > limit) {
        const nextItem = messages.pop();
        nextCursor = nextItem?.id;
      }

      return { messages, nextCursor };
    }),
});

export type AppRouter = typeof appRouter;
