// app/components/Messagee.tsx
import React, { forwardRef } from "react";
import { chatbotIcons } from "../Icons/chatboxIcons";
import ReactMarkdown from "react-markdown";
import { format } from "date-fns";
import { cn } from "../../app/lib/utils";

export type ExtendedMessage = {
  id: string;
  createdAt: string;
  text: string | React.ReactNode;
  isUserMessage: boolean;
};

interface MessageeProps {
  message: ExtendedMessage;
  isNextPersonSame: boolean;
}

const Messagee = forwardRef<HTMLDivElement,MessageeProps>( ({ message, isNextPersonSame },ref) => {
  const isUser = message.isUserMessage;

  return (
    <div ref={ref} className={cn("flex items-end gap-2", { "justify-end": isUser, "justify-start": !isUser })}>
      <div
        className={cn("relative flex h-6 w-6 items-center justify-center rounded-sm shrink-0", {
          "order-2 bg-blue-600": isUser,
          "order-1 bg-zinc-800": !isUser,
          invisible: isNextPersonSame,
        })}
      >
        {isUser ? (
          <chatbotIcons.user className="h-3/4 w-3/4 fill-zinc-200 text-zinc-200" />
        ) : (
          <chatbotIcons.logo className="h-3/4 w-3/4 fill-zinc-300 text-zinc-300" />
        )}
      </div>

      <div className={cn("flex flex-col max-w-md", { "order-1 items-end": isUser, "order-2 items-start": !isUser })}>
        <div
          className={cn("px-4 py-2 rounded-lg", {
            "bg-blue-600 text-white": isUser,
            "bg-gray-200 text-gray-900": !isUser,
            "rounded-br-none": isUser && isNextPersonSame,
            "rounded-bl-none": !isUser && isNextPersonSame,
          })}
        >
          {typeof message.text === "string" ? (
            <div className={cn("prose prose-sm max-w-none", { "prose-invert": isUser })}>
              <ReactMarkdown>{message.text}</ReactMarkdown>
            </div>
          ) : (
            message.text
          )}
          
            {message.createdAt ? (
          <div className={cn("text-xs select-none mt-2 w-full", { "text-right text-blue-300": isUser, "text-left text-zinc-500": !isUser })}>
            {format(new Date(message.createdAt), "HH:mm")}
          </div>
        ) : null}
        </div>

      
      </div>
    </div>
  );
})

export default Messagee;
