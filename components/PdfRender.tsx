"use client";

import {
  ChevronDown,
  ChevronUp,
  Key,
  Loader2,
  RotateCw,
  Search,
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { toast } from "sonner";
import { useResizeDetector } from "react-resize-detector";
import { Button } from "./ui/button";
import { Input } from "@/components/ui/input";
import z, { string } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "../app/lib/utils";
interface PdfProps {
  url: string;
}
import { DropdownMenu } from "./ui/dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import SimpleBar from "simplebar-react";
import PdfFullscreen from "./PdfFullscreen";
import { NavbarContext } from "./navbarcontext";
export default function PdfRender({ url }: PdfProps) {
  const {isPdf,setIsPdf} = useContext(NavbarContext)

  const [pdf, setPdf] = useState<{
    Document: any;
    Page: any;
  } | null>(null);
  const [currPage, setCurrPage] = useState(1);
  const [pageSize, setPageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [numpages, setNumPages] = useState<number>(0);
  const [scales, setScales] = useState(1);
  const { width, height, ref } = useResizeDetector();
  const [rotate ,setRotate] = useState(0);
  const CustomValidator = z
    .object({
      Page: z.string(),
    })
    .refine(
      (data) => {
        const page = Number(data.Page);
        return page > 0 && page <= numpages;
      },
      {
        message: "Invalid page number",
        path: ["Page"],
      }
    );

  type TCustomValidator = z.infer<typeof CustomValidator>;
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<TCustomValidator>({
    defaultValues: {
      Page: "1",
    },
    resolver: zodResolver(CustomValidator),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  useEffect(() => {
    setValue("Page", String(currPage), {
      shouldDirty: false,
      shouldTouch: false,
      shouldValidate: false,
    });
  }, [currPage, setValue]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const mod = await import("react-pdf");
      const pdfjs = mod.pdfjs;

      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();

      if (mounted) {
        setPdf({
          Document: mod.Document,
          Page: mod.Page,
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (!pdf) {
    return (
      <div className="flex h-full items-center justify-center text-zinc-500">
        Loading PDF…
      </div>
    );
  }

  const { Document, Page } = pdf;

  const scale =
    width && height && pageSize
      ? Math.min(width / pageSize.width, height / pageSize.height)
      : 1;
  const onSubmit = (data: TCustomValidator) => {
    setCurrPage(Number(data.Page));
  };

  return (
    <div className={cn("w-[95%] h-[98%] rounded-3xl border border-zinc-300 shadow-2xl overflow-hidden bg-white md:inline-flex ",
      !isPdf &&" hidden ")}
    >
      <div className="flex h-full w-full flex-col bg-white">
        <div
          className="border-b border-zinc-300 shadow-sm flex p-3 items-center
        justify-between"
        >
          <div className="flex space-x-2">
            <button
              disabled={currPage <= 1}
              className="h-9 w-9 border-white border hover:border-zinc-100 flex justify-center items-center hover:shadow-md cursor-pointer transition-all rounded-lg "
              onClick={() =>
                setCurrPage((prev) => (prev - 1 > 1 ? prev - 1 : 1))
              }
            >
              <ChevronDown size={18} className="text-zinc-600" />
            </button>

            <div className="flex justify-center items-center space-x-1.5 text-zinc-500">
              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  {...register("Page")}
                  className={cn(
                    "flex text-xs border-zinc-300 w-12 h-7",
                    errors.Page && "outline outline-2 outline-red-500"
                  )}
                />
              </form>
              <span className="text-xl">/</span>
              <span className="text-md">{numpages}</span>
            </div>
            <button
              disabled={numpages === undefined || currPage === numpages}
              className="h-9 w-9 border-white border hover:border-zinc-100 flex justify-center items-center hover:shadow-md cursor-pointer transition-all rounded-lg "
              onClick={() =>
                setCurrPage((prev) =>
                  prev + 1 > numpages ? numpages : prev + 1
                )
              }
            >
              <ChevronUp size={18} className="text-zinc-600" />
            </button>
          </div>
          <div className=" ">
          
            <div className ="flex text-zinc-600">
            <PdfFullscreen Fileurl={url}/>

              <Button variant={"ghost"}
              onClick={()=>setRotate((prev)=>prev+90)} className="mr-2" >
                <RotateCw />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center space-x-1 mr-2 h-9 px-2 border
        hover:shadow-md transition-all cursor-pointer  rounded-tr-2xl"
                  >
                    <Search size={18} className="text-zinc-500" />
                    <span className="text-sm">{Math.round(scales * 100)}%</span>
                    <ChevronDown size={16} className="text-zinc-600" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="bg-white border shadow-md  z-40 w-full">
                  <DropdownMenuItem
                    className="cursor-pointer w-23"
                    onClick={() => setScales(1)}
                  >
                    100%
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setScales(1.25)}>
                    125%
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setScales(1.5)}>
                    150%
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setScales(2)}>
                    200%
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setScales(2.5)}>
                    250%
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        <SimpleBar autoHide={false} className="h-[calc(100vh-12rem)]">
          <div ref={ref} className="bg-zinc-100 flex">
            <Document
              file={url}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={() => toast.error("Failed to load PDF")}
              loading={
                <Loader2 className="h-6 w-6 animate-spin text-zinc-600" />
              }
            >
              <Page
                pageNumber={currPage}
                width={width ? Math.floor(width * scales) : undefined}
                  rotate={rotate}
                onLoadSuccess={(page) =>
                  setPageSize({
                    width: page.originalWidth,
                    height: page.originalHeight,
                  })
                
                }
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="bg-white shadow-lg"
              />
            </Document>
          </div>
        </SimpleBar>
      </div>
    </div>
  );
}
