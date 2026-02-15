import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger ,DialogTitle, DialogClose} from "./ui/dialog";
import {
  ChevronDown,
  ChevronUp,
  Key,
  Loader2,
  RotateCw,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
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
  Fileurl: string;
}

import SimpleBar from "simplebar-react";



const PdfFullscreen = ({ Fileurl }: PdfProps) => {const [pdf, setPdf] = useState<{
    Document: any;
    Page: any;
  } | null>(null);
  const [currPage, setCurrPage] = useState(1);
  const [pageSize, setPageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [numPages, setNumPages] =useState<number>(0);
  const [scales, setScales] = useState(1);
  const { width, height, ref } = useResizeDetector();
  const [rotate, setRotate] = useState(0);
  const [isOpen, setOpen] = useState(false);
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
        <Loader2 className="h-4 w-4 animate-spin"/>
      </div>
    );
  }

  const { Document, Page } = pdf;
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(v) => {
        if (!v) {
          setOpen(v);
        }
      }}
    >
      <DialogTrigger  asChild onClick={() => setOpen(true)} >
        <Button variant={"ghost"}className="">
          <Expand></Expand>
        </Button>
      </DialogTrigger>
      <DialogTitle>
      </DialogTitle>
      
      <DialogContent className="max-w-6xl overflow-hidden" >
        <SimpleBar autoHide={false} className="h-[calc(100vh-5rem)]  " >
          <div ref={ref} className="bg-zinc-100 flex border-13" >
            <Document
              file={Fileurl}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={() => toast.error("Failed to load PDF")}
              loading={
                <Loader2 className="h-6 w-6 animate-spin text-zinc-600" />
              }
            >
              {Array.from({ length: numPages }, (_, i) => (
                <Page
                  key={i}
                  pageNumber={i + 1}
                  width={width ?? 1}
                  rotate={rotate}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  className="mb-4 bg-white shadow-lg"
                  loading={
                    <div className="h-[400px] w-full animate-pulse rounded bg-zinc-200" />
                  }
                />
              ))}
            </Document>
          </div>
        </SimpleBar>
      </DialogContent>
      
    </Dialog>
  );
};
export default PdfFullscreen;
