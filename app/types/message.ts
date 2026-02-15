import { AppRouter } from "@/trpc/router";
import { inferRouterOutputs } from "@trpc/server";
import { ReactNode } from "react";

type RouterOutput = inferRouterOutputs<AppRouter>
type  Messages = RouterOutput["getFileMessages"]["messages"]
type OmitText = Omit<Messages[number],"text">
type ExtentText = {
    text : string | ReactNode
}
export  type ExtendedMessage = OmitText & ExtentText