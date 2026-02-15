// lib/rag-pipeline.ts
import { db } from "../../././lib/db"; // adjust if your prisma import path differs
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

import { OllamaEmbeddings } from "@langchain/ollama";
import fetch from "node-fetch";
import crypto from "crypto";

// Vector DB wrapper (Pinecone / other wrapper). Must implement namespace().upsert / query / delete
import { index as vectorIndex } from "../../lib/pinecone"; // adjust path to your wrapper

/* --------------------------
   Config
---------------------------*/
const EMBD_MODEL = process.env.EMBED_MODEL ?? "mxbai-embed-large";
const OLLAMA_BASE = (process.env.OLLAMA_BASE ?? "http://localhost:11434").replace(/\/+$/, "");
const MIN_CHARS_TO_INDEX = Math.max(16, Number(process.env.MIN_CHARS_TO_INDEX ?? 20));

/* --------------------------
   Utilities
---------------------------*/
function normalizeText(t?: string) {
  return (t ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/\t/g, " ")
    .replace(/[ \u00A0]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitIntoParagraphs(text: string) {
  return normalizeText(text)
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean);
}

function splitParagraphToSentences(paragraph: string) {
  // conservative sentence splitter
  return paragraph
    .split(/(?<=[.?!])\s+(?=[A-Z0-9])/)
    .map(s => s.trim())
    .filter(Boolean);
}

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

/* --------------------------
   Upsert vectors for a chunk (semantic + optional summary)
   - Only uses embedder -> vectorIndex upsert
---------------------------*/
async function upsertVectorsForChunk(namespace: string, chunkId: string, chunkText: string, summary?: string, extraMeta?: Record<string, any>) {
  const embedder = new OllamaEmbeddings({ model: EMBD_MODEL, baseUrl: OLLAMA_BASE });

  const vectors: Array<{ id: string; values: number[]; metadata: any }> = [];

  try {
    const semText = (summary && summary.length > 20) ? (summary + "\n\n" + chunkText.slice(0, 800)) : chunkText.slice(0, 1200);
    const vec = await embedder.embedQuery(semText);
    vectors.push({
      id: `${namespace}::chunk::semantic::${chunkId}`,
      values: vec as number[],
      metadata: { chunkId, type: "semantic", ...extraMeta },
    });
  } catch (e) {
    console.warn("semantic embed failed for chunk", chunkId, (e as any)?.message ?? e);
  }

  if (summary && summary.length > 8) {
    try {
      const vec2 = await embedder.embedQuery(summary.slice(0, 800));
      vectors.push({
        id: `${namespace}::chunk::summary::${chunkId}`,
        values: vec2 as number[],
        metadata: { chunkId, type: "summary", ...extraMeta },
      });
    } catch (e) {
      console.warn("summary embed failed for chunk", chunkId, (e as any)?.message ?? e);
    }
  }

  if (vectors.length > 0) {
    try {
      await vectorIndex.namespace(namespace).upsert(vectors);
      return vectors.map(v => v.id);
    } catch (e) {
      console.error("vector upsert failed", (e as any)?.message ?? e);
    }
  }
  return [];
}

/* --------------------------
   Main pipeline: processFileUpload (vector-only)
   - splits pages -> paragraphs/sentences
   - de-dupes by content hash
   - inserts documentChunk rows
   - upserts embeddings into vector DB
---------------------------*/
export async function processFileUpload(opts: {
  fileKey: string;
  fileName: string;
  userId: string;
  pages: { pageNumber: number; text: string }[];
  namespace?: string;
  existingFileId?: string;
  fileUrl?: string;
}) {
  const namespace = opts.namespace ?? opts.fileKey;

  // create or reuse file record
  let createdFile: any;
  if (opts.existingFileId) {
    createdFile = await db.file.findUnique({ where: { id: opts.existingFileId } });
    if (!createdFile) {
      createdFile = await db.file.create({
        data: {
          key: opts.fileKey,
          name: opts.fileName,
          url: opts.fileUrl ?? "",
          userId: opts.userId,
          uploadStatus: "PROCESSING",
        },
      });
    } else {
      await db.file.update({
        where: { id: createdFile.id },
        data: { uploadStatus: "PROCESSING", url: opts.fileUrl ?? createdFile.url },
      });
    }
  } else {
    createdFile = await db.file.create({
      data: {
        key: opts.fileKey,
        name: opts.fileName,
        url: opts.fileUrl ?? "",
        userId: opts.userId,
        uploadStatus: "PROCESSING",
      },
    });
  }

  console.info(`[vector-only pipeline] start file=${createdFile.id} pages=${opts.pages.length}`);

  // split pages into paragraphs, dedupe by content hash
  const perPageParagraphs = opts.pages.map(p => splitIntoParagraphs(normalizeText(p.text)));
  const seen = new Set<string>();
  const toCreateChunks: Array<{ page: number; content: string; section?: string }> = [];

  for (let pIdx = 0; pIdx < perPageParagraphs.length; pIdx++) {
    const pageNumber = opts.pages[pIdx]?.pageNumber ?? (pIdx + 1);
    const paras = perPageParagraphs[pIdx] ?? [];
    for (const para of paras) {
      const normalized = normalizeText(para);
      const hash = crypto.createHash("sha1").update(normalized).digest("hex");
      if (seen.has(hash)) continue;
      seen.add(hash);

      const firstLine = normalized.split(/\r?\n/)[0] ?? "";
      const sectionTitle = (firstLine && firstLine.length < 120 && firstLine === firstLine.toUpperCase()) ? firstLine : `Page ${pageNumber}`;
      toCreateChunks.push({ page: pageNumber, content: normalized, section: sectionTitle });

      // also split to sentences and add non-trivial ones
      const sents = splitParagraphToSentences(normalized);
      for (const s of sents) {
        const ns = normalizeText(s);
        if (ns.length < 30) continue;
        const h2 = crypto.createHash("sha1").update(ns).digest("hex");
        if (seen.has(h2)) continue;
        seen.add(h2);
        toCreateChunks.push({ page: pageNumber, content: ns, section: sectionTitle });
      }
    }
  }

  console.info(`[vector-only pipeline] prepared ${toCreateChunks.length} chunks`);

  // bulk insert chunks in batches (createMany where possible)
  for (let i = 0; i < toCreateChunks.length; i += 200) {
    const slice = toCreateChunks.slice(i, i + 200).map(c => ({
      fileId: createdFile.id,
      fileKey: opts.fileKey,
      page: c.page,
      section: c.section,
      content: c.content,
      summary: null,
      partIndex: 0,
      partsTotal: 1,
    }));
    try {
      await db.documentChunk.createMany({ data: slice });
    } catch (err) {
      // fallback to per-row insert if createMany fails
      console.warn("createMany failed, falling back to per-row inserts", (err as any)?.message ?? err);
      for (const r of slice) {
        try {
          await db.documentChunk.create({ data: r });
        } catch (e) {
          // ignore single row failures
        }
      }
    }
  }

  const allInserted = await db.documentChunk.findMany({ where: { fileId: createdFile.id } });
  console.info(`[vector-only pipeline] inserted ${allInserted.length} rows into documentChunk`);

  // Upsert embeddings for each chunk (sequential; add parallelism if desired)
  let upsertedCount = 0;
  for (const c of allInserted) {
    try {
      if ((c.content ?? "").length < MIN_CHARS_TO_INDEX) continue;
      const meta = { fileKey: opts.fileKey, page: c.page, section: c.section };
      await upsertVectorsForChunk(namespace, String(c.id), c.content, undefined, meta);
      upsertedCount++;
      if (upsertedCount % 50 === 0) {
        console.info(`[vector-only pipeline] upserted ${upsertedCount}/${allInserted.length}`);
        await sleep(150);
      }
    } catch (e) {
      console.warn("upsert per-chunk failed", c.id, (e as any)?.message ?? e);
    }
  }

  // mark file successful
  await db.file.update({ where: { id: createdFile.id }, data: { uploadStatus: "SUCCESS" } }).catch(()=>{});
  console.info(`[vector-only pipeline] finished file=${createdFile.id} upserted=${upsertedCount}`);

  return { fileId: createdFile.id, namespace };
}

/* --------------------------
   UploadThing router (vector-only)
---------------------------*/
const f = createUploadthing();

const middleware = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user || !user.id) throw new Error("Unauthorized");
  return { userId: user.id };
};

const onUploadComplete = async (params: {
  metadata: Awaited<ReturnType<typeof middleware>>;
  file: { key: string; name: string; url?: string; ufsUrl?: string };
}) => {
  const { metadata, file } = params;
  // avoid duplicates
  const isFileExist = await db.file.findFirst({ where: { key: file.key } });
  if (isFileExist) return;

  // create file row
  const createdFile = await db.file.create({
    data: {
      key: file.key,
      name: file.name,
      userId: metadata.userId,
      url: file.ufsUrl ?? file.url ?? "",
      uploadStatus: "PROCESSING",
    }
  });

  try {
    const fileUrl = file.ufsUrl ?? file.url;
    if (!fileUrl) throw new Error("no file url from uploadthing");

    const res = await fetch(fileUrl);
    if (!res.ok) throw new Error(`fetch failed ${res.status}`);
    const blob = await res.blob();

    // PDFLoader accepts Blob
    const loader = new PDFLoader(blob as any);
    const pageDocs = await loader.load();

    const pages = pageDocs.map((d, i) => ({ pageNumber: i + 1, text: (d.pageContent ?? "").trim() }));

    // call minimal vector-only pipeline
    await processFileUpload({
      fileKey: file.key,
      fileName: file.name,
      userId: metadata.userId,
      pages,
      namespace: createdFile.id,
      existingFileId: createdFile.id,
      fileUrl: file.ufsUrl ?? file.url
    });

  } catch (err) {
    console.error("onUploadComplete (vector-only) failed", (err as any)?.message ?? err);
    await db.file.update({ where: { id: createdFile.id }, data: { uploadStatus: "FAILED" } }).catch(()=>{});
  }
};

export const ourFileRouter = {
  pdfUploader: f({
    pdf: {
      maxFileSize: "1GB"
    }
  }).middleware(middleware).onUploadComplete(onUploadComplete),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
