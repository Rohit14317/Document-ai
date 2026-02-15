"use client";

import Link from "next/link";
import MaxWidthWrapper from "./MaxWidthWrapper";
import { buttonVariants } from "./ui/button";
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs";
import { ArrowRight, LogOutIcon } from "lucide-react";
import { cn } from "../app/lib/utils";
import { Menu } from "lucide-react";
import SideMenu from "./SideMenu";
import { useContext, useState } from "react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import {Button} from "./ui/button";
import { RotateCw ,RefreshCcw} from "lucide-react";
import { NavbarContext } from "./navbarcontext";
import { Router } from "next/router";

type NavbarProps = {
  variant?: "default" | "dashboard" | "chatbot";
};

const Navbar = ({ variant = "default" }: NavbarProps) => {
  const isDashboard = variant === "dashboard";
  const isChatbot = variant === "chatbot";
  const {isPdf,setIsPdf} = useContext(NavbarContext)
    const [open, setOpen] = useState(false);
  return (
    <>
   <SideMenu  open={open} onClose={() => setOpen(false)} />
  
     <div className="sticky inset-x-0 top-0 z-30 w-full border-b border-gray-300 bg-white/75 backdrop-blur-lg transition-all">
    
      
    <nav >
    
      <MaxWidthWrapper>
        <div className="flex h-14 items-center md:justify-between
        justify-between  ">
          
          {/* Logo */}
          <div className="flex items-center gap-2 space-x-2">

          {!(variant === "default") && <button className="md:hidden lg:hidden sm:inline-block">
            <Menu  size={22}  onClick={()=>{setOpen(true)}}/>
            </button>}
          <Link href="/" className="z-40 font-semibold sm:text-sm md:text-lg
          sm : text-sm">
            Document ChatBox
          </Link>
            </div>
            
          {/* Desktop Menu */}
          <div className=" sm:flex items-center justify-around md : gap-4 lg:gap-6 ">
            <Link
              href="/pricing"
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "sm",
                }),
                "hidden md:inline-flex"
              )}
            >
              Pricing
            </Link>
            {isDashboard ||isChatbot? (<div></div>) :(
            <LoginLink
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "sm",
                }),
                "hidden sm:inline-block mt-2"
              )}
            >
              Sign In
            </LoginLink>)}

            {isDashboard || isChatbot ? (
  <div>
    <LogoutLink
      className={cn(
        buttonVariants({
          variant: "default",
        }),
        "bg-linear-to-r from-purple-500 to-blue-700 hover:from-red-500 hover:to-red-700 hover :shadow-md text-white font-bold p-2 md:px-8 py-3 rounded-full shadow-lg transition-all flex items-center gap-2 sm:gap-1 text-sm   h-10 w-auto flex items-center justify-center gap-2 transition-all duration-300 ease-in-out hover:shadow-lg hidden md:inline-flex")}
    >
      <LogOutIcon className="h-5 w-5" />
      <div className="text-sm  ">Sign out</div>
    </LogoutLink>
  </div>
) : (
  <RegisterLink
    className={cn(
      buttonVariants({
        variant: "default",
        size: "lg",
      }),
      "bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold sm:px-5 md:px-8 py-3 rounded-full shadow-lg transition-all flex items-center gap-2 sm:gap-0 sm:text-sm"
    )}
  >
    Get Started
    <ArrowRight className="h-5 w-5" />
  </RegisterLink>
  
)}
</div>

        {isChatbot && 
          <RefreshCcw className="transition-transform duration-300 active:-rotate-360 mx-2 text-zinc-600
          sm:inline-flex md:hidden transition-all duration-100"
          onClick={() => {setIsPdf(!isPdf)
            
          }}
           />}
        </div>
        
      </MaxWidthWrapper>
    </nav>
  

    </div></>
   
  );
};

export default Navbar;
