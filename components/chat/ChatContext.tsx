// app/components/ChatContext.tsx
"use client";

import React, {
  createContext,
  ReactNode,
  ChangeEvent,
  useRef,
  useState,
} from "react";
import { trpc } from "@/app/_trpc/client";
import { INFINITE_QUERY_LIMIT } from "../../config/Infinte-query";

export type ExtendedMessage = {
  id: string;
  createdAt: string;
  text: string;
  isUserMessage: boolean;
};

type StreamResponse = {
  addMessage: () => void;
  message: string;
  handleInputChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  isLoading: boolean;
};

export const ChatContext = createContext<StreamResponse>({
  addMessage: () => {},
  message: "",
  handleInputChange: () => {},
  isLoading: false,
});

interface Props {
  fileId: string;
  children: ReactNode;
}

export const ChatContextProvider = ({ fileId, children }: Props) => {
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const utils = trpc.useContext();
  const backupMessage = useRef("");

  // mutation using react-query's useMutation style wrapper (we use trpc utils for cache)
  // We'll do optimistic update inside onMutate and stream handling in onSuccess below
  const sendMessage = async (payload: { message: string }) => {
    
    const response = await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileId,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    return response.body; // ReadableStream | null
  };

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const addMessage = async () => {
    if (!message.trim()) return;

    setIsLoading(true);
    backupMessage.current = message;

    const userText = message; // original for display
    const normalized = message.trim().toLowerCase(); // sent to server
    const optimisticId = `optimistic-${crypto.randomUUID?.() ?? Date.now()}`;

    // --- onMutate: optimistic insertion (safe if cache empty) ---
    // cancel ongoing fetches for this query key
    try {
      await utils.getFileMessages.cancel({ fileId, limit: INFINITE_QUERY_LIMIT } as any);
    } catch {
      // ignore if cancel signature differs
      try {
        await utils.getFileMessages.cancel();
      } catch {
        /* ignore */
      }
    }

    // snapshot previous pages for rollback
    const previous = utils.getFileMessages.getInfiniteData({
      fileId,
      limit: INFINITE_QUERY_LIMIT,
    } as any);

    // build optimistic messages
    const userMessage: ExtendedMessage = {
      createdAt: new Date().toISOString(),
      id: optimisticId,
      text: userText,
      isUserMessage: true,
    };

    const assistantPlaceholder: ExtendedMessage = {
      createdAt: new Date().toISOString(),
      id: `${optimisticId}-assistant`,
      text: "",
      isUserMessage: false,
    };

    // set optimistic cache (if no cache exists create initial pages)
    utils.getFileMessages.setInfiniteData(
      { fileId, limit: INFINITE_QUERY_LIMIT },
      (old) => {
        if (!old || !old.pages || old.pages.length === 0) {
          return {
            pages: [
              {
                messages: [userMessage, assistantPlaceholder],
                nextCursor: undefined,
              },
            ],
            pageParams: [],
          } as any;
        }

        // append to newest page (we assume pages[0] is newest page)
        const newPages = [...old.pages];
        const latest = { ...newPages[0] };
        latest.messages = [userMessage, ...latest.messages]; // newest-first within page
        newPages[0] = latest;
        return { ...old, pages: newPages };
      }
    );

    // clear input immediately
    setMessage("");

    // now send network request and stream
    try {
      const stream = await sendMessage({ message: normalized });

      if (!stream) {
        // server sent no body — treat as error
        throw new Error("No stream from server");
      }

      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accResponse = "";

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = decoder.decode(value);
          accResponse += chunk;

          // update assistant placeholder inside cache with streaming text
          utils.getFileMessages.setInfiniteData(
            { fileId, limit: INFINITE_QUERY_LIMIT },
            (old) => {
              if (!old || !old.pages) return old;
              // ensure we update newest page only
              const newPages = old.pages.map((page, idx) => {
                if (idx !== 0) return page;
                // find if ai-response placeholder exists
                const hasAi = page.messages.some((m) => m.id === `${optimisticId}-assistant` || m.id === "ai-response");
                let updatedMessages = page.messages;
                if (!hasAi) {
                  // insert at top (newest-first)
                  updatedMessages = [
                    { createdAt: new Date().toISOString(), id: `${optimisticId}-assistant`, text: accResponse, isUserMessage: false },
                    ...updatedMessages,
                  ];
                } else {
                  // update existing assistant placeholder text
                  updatedMessages = updatedMessages.map((m) =>
                    m.id === `${optimisticId}-assistant` || m.id === "ai-response"
                      ? { ...m, text: accResponse }
                      : m
                  );
                }
                return { ...page, messages: updatedMessages };
              });
              return { ...old, pages: newPages };
            }
          );
        }
      }

      // when stream finishes: clear optimistic placeholders by invalidating
      await utils.getFileMessages.invalidate({ fileId, limit: INFINITE_QUERY_LIMIT } as any);
      setIsLoading(false);
    } catch (err) {
      console.error("send message error", err);
      // rollback: restore previous pages if available, else invalidate
      if (previous) {
        utils.getFileMessages.setInfiniteData(
          { fileId, limit: INFINITE_QUERY_LIMIT },
          () => previous
        );
      } else {
        await utils.getFileMessages.invalidate({ fileId, limit: INFINITE_QUERY_LIMIT } as any);
      }
      setMessage(backupMessage.current);
      setIsLoading(false);
    }
  };

  return (
    <ChatContext.Provider
      value={{
        addMessage,
        message,
        handleInputChange,
        isLoading,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContextProvider;
