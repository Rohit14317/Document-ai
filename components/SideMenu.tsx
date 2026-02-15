"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { LogOutIcon } from "lucide-react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs";
import {cn} from "../app/lib/utils"
type SideMenuProps = {
  open: boolean,
  onClose: () => void,
  className ?:string
};

export default function SideMenu({ open, onClose,className }: SideMenuProps) {
  // Lock background scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
        className={cn(`fixed relative-isolate inset-0 z-100  flex ${open ? "" : "pointer-events-none"}`,{className})}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Side Panel */}
      <aside
        className={`absolute left-0 top-0 h-full w-72 bg-white shadow-xl
        transform transition-transform duration-300 ease-out
        ${open ? "-translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between px-4 border-b">
          <span className="text-sm font-semibold">Menu</span>
          <button onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex flex-col gap-4 p-4 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/help">Help</Link>
          <LogoutLink
    className="flex items-center gap-2 text-red-500"
    >
      <LogOutIcon className="h-3 w-3" />
      <div className="text-sm  ">Sign out</div>
    </LogoutLink>
        </nav>
      </aside>
    </div>
  );
}
