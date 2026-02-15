

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { db } from "../../lib/db";
import PdfRender from "@/components/PdfRender";
import Chatbox from "@/components/chat/Chatbox";
import Navbar from "@/components/Navbar";
import { useContext } from "react";
import { NavbarContext } from "@/components/navbarcontext";
import { cn } from "@/app/lib/utils";
interface PageProps {
    params: Promise<{ fileid: string }>;
  }
  
  const Page = async ({ params }: PageProps) => {
    
    const { fileid } = await params; // ✅ unwrap the Promise
  
    const {getUser} = getKindeServerSession();
    const user = await getUser();
    if (!user || !user.id) {
      redirect(`/auth-callback?origin=/dashboard/${fileid}`);

    }
    
    const file = await db.file.findFirst({
        where: { id: fileid, userId: user.id },
    });
    if (!file) {
      redirect("/dashboard");
    }
    return <div  className="h-screen overflow-y-auto no-scrollbar">
    <Navbar variant ="chatbot"/>
     <div className="flex flex-[1.2] justify-between flex-col h-[calc(100vh-3.5rem)]  lg:flex-row
     ">
        <div className = {cn("mx-auto   w-full lg:max-w-7xl lg:flex  flex justify-center items-center ")}>
          
          <PdfRender url = {file.url}/>
         
           
        </div>
        <div className="flex grow min-w-[42%]
         h-full border-l ">
            <Chatbox fileid={file.id}/>
        </div>
    </div> </div>
   
  };
  
  export default Page;
  
//   <Navbar variant="dashboard" />

// <div className="grid h-[calc(100vh-3.5rem)] grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
//   {/* PDF VIEWER */}
//   <div className="flex items-center justify-center overflow-hidden">
//     <PdfRender url={file.url} />
//   </div>

//   {/* CHAT */}
//   <div className="h-full border-l border-amber-800 bg-amber-900">
//     <Chatbox />
//   </div>
// </div>
