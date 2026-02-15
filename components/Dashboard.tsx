"use client";

import { Ghost, Loader2, Plus, Search, Trash } from "lucide-react";
import Navbar from "./Navbar";
import UploadButton from "./UploadButton";
import { trpc } from "../app/_trpc/client";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { File, MessageSquare } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { cn } from "../app/lib/utils";
import { useContext, useEffect, useRef, useState } from "react";
import { NavbarContext } from "./navbarcontext";
import { useRouter } from "next/navigation";
import MetadataPanel from "./MetadataPanel";

type ActiveFile = {
  name: string;
  createdAt: string;
  size?: number;
  pages?: number;
};

const Dashboard = () => {
  /* ---------------- STATE ---------------- */
  const [search, setSearch] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [currentlyDeleting, setCurrentlyDeleting] = useState<string | null>(
    null
  );
  const [openMeta, setOpenMeta] = useState(false);
  const [activeFile, setActiveFile] = useState<ActiveFile | null>(null);

  /* ---------------- REFS ---------------- */
  const searchRef = useRef<HTMLDivElement>(null);

  /* ---------------- EFFECTS ---------------- */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target as Node)
      ) {
        setIsSearchActive(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- CONTEXT ---------------- */
  const router = useRouter();
  const { setIsPdf } = useContext(NavbarContext);

  /* ---------------- DATA ---------------- */
  const { data: files, isLoading } = trpc.getUserFiles.useQuery();
  const utils = trpc.useContext();

  const { mutate: deleteFile } = trpc.deleteFile.useMutation({
    onMutate: ({ id }) => setCurrentlyDeleting(id),
    onSuccess: () => utils.getUserFiles.invalidate(),
    onSettled: () => setCurrentlyDeleting(null),
  });

  /* ---------------- HELPERS ---------------- */
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });

  const filteredFiles = files?.filter((file) =>
    file.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ---------------- RENDER ---------------- */
  return (
    <div>
      <Navbar variant="dashboard" />

      <main className="mx-auto max-w-7xl p-10">
        <div className="flex justify-around items-center gap-1.5">
          {/* Title */}
          <h1
            className={cn(
              "text-2xl font-bold tracking-tight lg:text-4xl transition-all duration-200 group-focus-within:opacity-0 group-focus-within:pointer-events-none",
              isSearchActive && "hidden md:inline-flex"
            )}
          >
            <div className="min-w-[100px]">My Files</div>
          </h1>

          {/* Search */}
          <div
            ref={searchRef}
            className={cn(
              "relative w-[100%] md:max-w-lg",
              isSearchActive && "pt-5 pb-5"
            )}
          >
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onFocus={() => setIsSearchActive(true)}
              onChange={(e) => setSearch(e.target.value)}
              className={cn(
                "w-full rounded-xl border border-zinc-300 bg-white px-10 py-2 text-sm shadow-sm transition-all duration-300 focus:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder:text-zinc-400 placeholder:transition-opacity focus:placeholder:opacity-0",
                isSearchActive && "p-4 px-10 transition-all duration-200"
              )}
            />

            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
              <Search />
            </span>

            {isSearchActive && (
              <button
                onClick={() => {
                  setSearch("");
                  setIsSearchActive(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                ✕
              </button>
            )}
          </div>

          <div className={cn(isSearchActive && "hidden md:inline-flex")}>
            <UploadButton />
          </div>
        </div>

        {/* FILE LIST */}
        {filteredFiles && filteredFiles.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
            {filteredFiles
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime()
              )
              .map((file) => (
                <li
                  key={file.id}
                  className="m-6 flex flex-col gap-1 rounded-lg border border-gray-100 shadow-xl transition-all duration-100 hover:shadow-md"
                >
                  <div className="flex items-center gap-2 p-5 cursor-default">
                    <File size={60}className="text-blue-500 p-1 h-10" />
                    <span
                      aria-label={file.name}
                      title={file.name}
                      className="text-md font-semibold truncate"
                    >
                      {file.name}
                    </span>
                  </div>

                  <div className="border-b border-gray-300" />

                  <div className="flex items-center justify-around gap-3 mt-3 mb-3">
                    <div
                      onClick={() => {
                        setActiveFile(file);
                        setOpenMeta(true);
                      }}
                      className="flex items-center gap-2 rounded-md p-2 text-zinc-500 transition-all duration-100 hover:bg-gray-100 hover:shadow-md hover:text-zinc-900 cursor-pointer"
                    >
                      <Plus size={15} />
                      <span className="text-md font-medium">
                        {formatDate(file.createdAt)}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-2 rounded-md p-2 text-zinc-500 transition-all duration-100 hover:bg-gray-100 hover:shadow-md cursor-pointer hover:text-zinc-900"
                      onClick={() => {
                        setIsPdf(false);
                        router.push(`dashboard/${file.id}`);
                      }}
                    >
                      <MessageSquare size={15} />
                      <span className="text-md font-medium">Message</span>
                    </div>

                    <button
                      className={cn(
                        buttonVariants({ variant: "ghost" }),
                        "flex items-center gap-1 text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                      )}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFile({ id: file.id });
                      }}
                    >
                      {currentlyDeleting === file.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash size={16} />
                      )}
                      <span className="md:hidden lg:inline-block">
                        Delete
                      </span>
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        ) : isLoading ? (
          <div className="mt-8">
            <Skeleton height={100} count={3} />
          </div>
        ) : files?.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-32">
            <Ghost size={100} className="text-gray-400" />
            <h3 className="mt-5 text-2xl font-semibold text-gray-600">
              No files uploaded here
            </h3>
            <p className="mt-2 text-gray-500">
              Let&apos;s upload to get started
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-32">
            <Ghost size={100} className="text-gray-400" />
            <h3 className="mt-5 text-2xl font-semibold text-gray-600">
              No files found
            </h3>
            <p className="mt-2 text-gray-500">
              Search a Different file
            </p>
          </div>
        )}

        {activeFile && (
          <MetadataPanel
            open={openMeta}
            onClose={() => setOpenMeta(false)}
            file={{
              name: activeFile.name,
              createdAt: activeFile.createdAt,
              size: activeFile.size,
              pages: activeFile.pages,
            }}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
