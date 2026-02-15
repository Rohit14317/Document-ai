"use client";

import React, { useState } from "react";
import Dropzone from "react-dropzone";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Cloud, File, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useUploadThing } from "../app/lib/uploadthing";
import { toast } from "sonner";
import { trpc } from "../app/_trpc/client";
import { start } from "repl";
import { Router } from "next/router";
import { useRouter } from "next/navigation";

const UploadDropzone = () => {
  const router = useRouter();

  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [UploadSuccess, setUploadSuccess] = useState(false);
  const {mutate:startPolling} = trpc.getFile.useMutation({
    onSuccess(data) {
      console.log("File data fetched:", data);
       new Promise<void>((resolve) => setTimeout(resolve, 5000));

      router.push(`/dashboard/${data.id}`);
    },
    onError(error) {
      console.error("Error fetching file data:", error);
    },
    retry:true
    
  });
  
  const { startUpload } = useUploadThing("pdfUploader");

  const startsimulatingProgress = () => {
    let prog = 0;
    const interval = setInterval(() => {
      prog += 1
      if (prog >= 90) {
        prog = 90;
        clearInterval(interval);
      }
      setProgress(prog);
    }, 10);
  };

  return (
    <div className="cursor-pointer">
      <Dropzone
        multiple={false}
        onDrop={async (files) => {
          setIsUploading(true);
          setUploadSuccess(false);
          setProgress(0);
          startsimulatingProgress();

          
            const res = await startUpload(files);
            console.log("Upload result:", res);

            if(!res || res.length === 0){
              toast.error("Upload failed. Please try again.");
              setIsUploading(false);
              setProgress(0);
              return;
            }
            const [File] = res;
            const key = File.key;
            if(!key){
              toast.error("Upload failed. Please try again.");
              setIsUploading(false);
              setProgress(0);
              return;
            }
          
            await setTimeout(() => {
              setIsUploading(false);
            }, 50);
            setProgress(100);
            setUploadSuccess(true);
            toast.success("File uploaded successfully!");
            
           startPolling({key})
          
            
            
           
        }}
      >
        {({ getRootProps, getInputProps, acceptedFiles }) => (
          <div
            {...getRootProps()}
            className="border-2 border-dashed border-gray-300
            text-center cursor-pointer hover:border-gray-400
            h-64 rounded-md"
          >
            <input {...getInputProps()} />

            <div className="flex flex-col items-center justify-center h-full w-full bg-gray-100 px-4 text-center">
              <Cloud className="mb-3 h-10 w-10 text-gray-400" />

              <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>

              <p className="text-xs text-gray-500">PDF (up to 4MB)</p>

              {acceptedFiles.length > 0 && !isUploading && UploadSuccess && (
                <div
                  className="max-w-xs mt-4 p-2 bg-white
                  flex items-center gap-2 rounded-md
                  overflow-hidden outline outline-1 outline-zinc-300
                  transition-all "
                >
                  <File className="h-6 w-6 text-zinc-700 shrink-0" />
                  <span className="text-sm text-zinc-500 truncate">
                    {acceptedFiles[0].name}
                  </span>
                </div>
              )}

              {isUploading && (
                <div className="w-full mt-5 flex items-center justify-center">
                  <Progress value={progress} className="bg-zinc-300" />
                </div>
              )}
              {
                progress === 100?(<div
                className="flex justify-content items-center text-zinc-500 px-2 py-2">
                  <Loader2 className="h-3 w-3 animate-spin"></Loader2>
                  <p className="mx-1"> Redirecting</p>
                </div>):null
              }
            </div>
          </div>
        )}
      </Dropzone>
    </div>
  );
};

const UploadButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Upload File</Button>
      </DialogTrigger>

      <DialogContent className="bg-white">
        <DialogHeader>
          <DialogTitle>Upload File</DialogTitle>
        </DialogHeader>

        <UploadDropzone />
      </DialogContent>
    </Dialog>
  );
};

export default UploadButton;
