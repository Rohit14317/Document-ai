"use client";

import Message from "./Message";
import ChatInput from "./ChatInput";
import { trpc } from "../../app/_trpc/client";
import { ChevronLeft, Loader2, XCircle } from "lucide-react";
import { buttonVariants } from "../ui/button";
import Link from "next/link";
import ChatContextProvider from "./ChatContext";
import { useContext } from "react";
import { NavbarContext } from "../navbarcontext";
import {cn} from "../../app/lib/utils"
const Chatbox = ({ fileid }: { fileid: string }) => {


  const { data, isLoading } = trpc.getFileUpload.useQuery(
    { fileid },
    {
      refetchInterval: (query) => {
        const data = query.state.data;
  
        if (data?.status === "SUCCESS" || data?.status === "FAILED") {
          return false;
        }
  
        return 500;
      },
    }
  );
  
  
  const {isPdf,setIsPdf} = useContext(NavbarContext);
  
  
  
  if(isLoading && !isPdf)
  {

    return(
    <div className="relative min-h-full
    w-full bg-zinc-50 flex divide-y  divide-zinc-200 flex-col justify-between  gap-1">
      <div className="flex-1 flex justify-center items-center flex-col mb-20">
        <div className="flex flex-col items-center gap-2 justify-center">
          <Loader2 className="h-8 w-8 text-blue-500  animate-spin"/>
          <h3 className="font-semibold text-xl">Loading...</h3>
          <p className="text-zinc-500 text-xs">
            We&apos;re Loading your PDF
          </p>
     </div>
        <ChatInput isdisabled={true}/>
      </div>
    </div>)
  }

  if(data?.status === "PROCESSING" && !isPdf)
  {
    return(
    <div className="relative min-h-full
    w-full bg-zinc-50 flex divide-y  divide-zinc-200 flex-col justify-between  gap-1">
      <div className="flex-1 flex justify-center items-center flex-col mb-20">
        <div className="flex flex-col items-center gap-2 justify-center">
          <Loader2 className="h-8 w-8 text-blue-500  animate-spin"/>
          <h3 className="font-semibold text-xl">Proceessing PDF...</h3>
          <p className="text-zinc-500 text-xs">
            This won&apos;t take long
          </p>
     </div>
        <ChatInput isdisabled={true}/>
      </div>
    </div>)
  }
  if(data?.status === "FAILED" && !isPdf )
  {
    return(
    <div className="relative min-h-full
    w-full bg-zinc-50 flex divide-y  divide-zinc-200 flex-col justify-between  gap-1">
      <div className="flex-1 flex justify-center items-center flex-col mb-20">
        <div className="flex flex-col items-center gap-2 justify-center">
          <XCircle className="h-8 w-8 text-red-500  "/>
          <h3 className="font-semibold text-xl">Proceessing PDF...</h3>
          <p className="text-zinc-500 text-xs">
            Retry again after sometimes
          </p>
          <Link href="/dashboard" className={
            buttonVariants(
              {
                variant:"secondary",
                className : "mt-4"
              }
            )
          }><ChevronLeft/> Back</Link>
     </div>
        <ChatInput isdisabled={true}/>
      </div>
    </div>)
  }
  
  return (
    <ChatContextProvider fileId={fileid}>
    <div className= {cn("relative flex min-h-[100%] flex-col justify-between divide-y divide-zinc-200 bg-zinc-50 min-w-[100%]", isPdf &&  "hidden md:inline-flex" )}>
      <div className="mb-28 flex flex-1 flex-col">
        <Message fileId={fileid}/>
      </div>
      <ChatInput isdisabled={false}/>
    </div>
    </ChatContextProvider>
  );

};

export default Chatbox;
