"use client"

import { X } from "lucide-react"
import { cn } from "@/app/lib/utils"

type MetadataPanelProps = {
  open: boolean
  onClose: () => void
  file: {
    name: string
    createdAt: string
    size?: number
    pages?: number
  }
}

export default function MetadataPanel({
  open,
  onClose,
  file,
}: MetadataPanelProps) {
  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <aside
        className={cn(
          "fixed right-0 top-0 h-full w-[320px] bg-white z-50 shadow-xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold text-lg">File Metadata</h2>
          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="p-4 space-y-4 text-sm">
          <MetaRow label="File name" value={file.name} />
          <MetaRow
            label="Uploaded"
            value={new Date(file.createdAt).toLocaleString()}
          />
          {file.pages && <MetaRow label="Pages" value={file.pages} />}
          {file.size && (
            <MetaRow
              label="Size"
              value={`${(file.size / 1024 / 1024).toFixed(2)} MB`}
            />
          )}
        </div>
      </aside>
    </>
  )
}

function MetaRow({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-zinc-500">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  )
}
