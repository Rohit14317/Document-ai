// app/api/doc-chat/sendMessage/route.ts

import { SendMessageValidator } from "@/app/lib/validators/SendMessageValidators";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextRequest } from "next/server";
import { db } from "@/app/lib/db";
import { OllamaEmbeddings } from "@langchain/ollama";
import { index } from "@/app/lib/pinecone";

import { CORE_SYSTEM_PROMPT } from "./prompts/core";

/* =========================
CONFIG
========================= */

const HISTORY_LIMIT = 6;
const VECTOR_TOP_K = 8;
const MAX_CONTEXT_TOKENS = 3500;

const OLLAMA_BASE = "http://localhost:11434";
const OLLAMA_MODEL = "llama3";

/* =========================
OLLAMA CALL
========================= */

async function callOllama(prompt: string) {
  return fetch(`${OLLAMA_BASE}/api/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt,
      temperature: 0.3,
      stream: true,
    }),
  });
}

/* =========================
TOKEN ESTIMATE
========================= */

function estimateTokens(text: string) {
  return Math.ceil(text.length / 4);
}

/* =========================
MAIN ROUTE
========================= */

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const { getUser } = getKindeServerSession();
    const user = await getUser();

    if (!user?.id)
      return new Response("Unauthorized", { status: 401 });

    const { fileId, message } =
      SendMessageValidator.parse(body);

    /* =========================
    SAVE USER MESSAGE
    ========================= */

    await db.message.create({
      data: {
        text: message,
        isUserMessage: true,
        userId: user.id,
        fileId,
      },
    });

    /* =========================
    GET HISTORY
    ========================= */

    const history = await db.message.findMany({
      where: { fileId, userId: user.id },
      orderBy: { createdAt: "desc" },
      take: HISTORY_LIMIT,
    });

    const conversation = history
      .reverse()
      .map(
        (m) =>
          `${m.isUserMessage ? "User" : "Assistant"}: ${m.text}`
      )
      .join("\n");

    /* =========================
    VECTOR SEARCH
    ========================= */

    const embeddings = new OllamaEmbeddings({
      model: "mxbai-embed-large",
      baseUrl: OLLAMA_BASE,
    });

    const queryVector =
      await embeddings.embedQuery(message);

    const vectorResults =
      await index.namespace(fileId).query({
        vector: queryVector,
        topK: VECTOR_TOP_K,
        includeMetadata: true,
      });

    /* =========================
    BUILD CONTEXT
    ========================= */

    let usedTokens = 0;

    const contextParts: string[] = [];

    for (const match of vectorResults.matches ?? []) {
      const chunkId =
        match.id.split("::").pop();

      if (!chunkId) continue;

      const chunk =
        await db.documentChunk.findUnique({
          where: { id: chunkId },
          select: {
            page: true,
            content: true,
            summary: true,
          },
        });

      if (!chunk) continue;

      const text =
        chunk.summary ||
        chunk.content ||
        "";

      const formatted =
        `Page ${chunk.page}: ${text}`;

      const tokens =
        estimateTokens(formatted);

      if (
        usedTokens + tokens >
        MAX_CONTEXT_TOKENS
      )
        break;

      usedTokens += tokens;

      contextParts.push(formatted);
    }

    const context =
      contextParts.join("\n\n");

    /* =========================
    BUILD NATURAL PROMPT
    ========================= */

    const prompt = `
${CORE_SYSTEM_PROMPT}

Here is some context from the document:

${context}

Conversation so far:
${conversation}

User: ${message}
Assistant:
`.trim();

    /* =========================
    CALL OLLAMA
    ========================= */

    const ollamaRes =
      await callOllama(prompt);

    if (!ollamaRes.ok) {
      const txt =
        await ollamaRes.text();

      return new Response(txt, {
        status: ollamaRes.status,
      });
    }

    /* =========================
    STREAM RESPONSE
    ========================= */

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    let fullAnswer = "";

    const stream =
      new ReadableStream({
        async start(controller) {
          const reader =
            ollamaRes.body!.getReader();

          let buffer = "";

          while (true) {
            const { value, done } =
              await reader.read();

            if (done) break;

            buffer += decoder.decode(value);

            const lines =
              buffer.split("\n");

            buffer =
              lines.pop() ?? "";

            for (const line of lines) {
              if (!line.trim()) continue;

              try {
                const json =
                  JSON.parse(line);

                if (json.response) {
                  const text =
                    json.response;

                  fullAnswer += text;

                  controller.enqueue(
                    encoder.encode(text)
                  );
                }
              } catch {}
            }
          }

          /* SAVE ASSISTANT REPLY */

          await db.message.create({
            data: {
              text: fullAnswer,
              isUserMessage: false,
              userId: user.id,
              fileId,
            },
          });

          controller.close();
        },
      });

    return new Response(stream, {
      headers: {
        "Content-Type":
          "text/plain; charset=utf-8",
      },
    });
  } catch (err) {
    console.error(err);

    return new Response(
      "Internal server error",
      { status: 500 }
    );
  }
};
