"use client";

import { Send } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useContext, useRef } from "react";
import { ChatContext, ChatContextProvider} from "./ChatContext";

const ChatInput = ({ isdisabled }: { isdisabled: boolean }) => {
  const { addMessage, handleInputChange, isLoading, message } =
    useContext(ChatContext);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const send = async () => {
    await addMessage();

    // ✅ reset height after send
    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
      textareaRef.current.focus();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 w-full">
      <form
        className="mx-2 flex flex-row gap-3 md:mx-4 md:last:mb-6 lg:mx-auto lg:max-w-2xl xl:max-w-3xl"
        onSubmit={(e) => e.preventDefault()} // ✅ prevent native submit
      >
        <div className="relative flex h-full flex-1 items-stretch md:flex-col">
          <div className="relative flex w-full flex-grow flex-col p-4">
            <div className="relative">
              <Textarea
                ref={textareaRef}
                value={message}               // ✅ CONTROLLED
                rows={1}
                placeholder="Enter your questions…"
                autoFocus
                disabled={isdisabled || isLoading}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = "44px";
                  el.style.height = el.scrollHeight + "px";
                }}
                className="
                  min-h-[50px]
                  w-full
                  resize-none
                  overflow-hidden
                  rounded-xl
                  border
                  border-input
                  bg-background
                  px-4
                  py-3
                  text-sm
                  leading-relaxed
                  shadow-sm
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-ring
                  focus-visible:ring-offset-2
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              />

              <button
                type="button"                 // ✅ important
                disabled={isdisabled || isLoading || !message.trim()}
                onClick={send}
                className="
                  absolute
                  bottom-3
                  right-1.5
                  h-9
                  w-9
                  rounded-xl
                  bg-blue-600
                  text-white
                  flex
                  items-center
                  justify-center
                  shadow-md
                  transition-all
                  hover:bg-blue-700
                  hover:scale-105
                  active:scale-95
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  focus:ring-offset-1
                "
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;
