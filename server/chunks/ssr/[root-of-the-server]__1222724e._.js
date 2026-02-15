module.exports = [
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
 // export default function Home() {
 //   return (
 //     <div className="relative min-h-screen overflow-hidden">
 //       <MaxWidthWrapper className="mb-12 mt-28 sm:mt-40 flex flex-col items-center justify-center text-center relative z-10">
 //         <div className="mx-auto mb-4 flex justify-center items-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm px-7 py-2 shadow-md transition-all hover:border-gray-300 hover:bg-white/60">
 //           <p className="text-sm font-semibold text-gray-700">
 //             📄 Document ChatBox
 //           </p>
 //         </div>
 //         <h1 className="max-w-4xl font-bold text-5xl md:text-6xl lg:text-7xl">
 //           Chat with your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Documents</span> in seconds.
 //         </h1>
 //         <p className="max-w-prose mt-5 text-zinc-600 sm:text-lg">
 //           Simply upload your files and start asking questions right away. Powered by OpenAI, ChromaDB and Next.js
 //         </p>
 //         <Link className={cn(buttonVariants({
 //           variant: "default",
 //           size: "lg"
 //         }), "mt-8 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-8 py-3 rounded-full shadow-lg transition-all")} href="/dashboard" target="_blank">
 //           Get Started <ArrowRight className="w-5 h-5 ml-2" />
 //         </Link>
 //       </MaxWidthWrapper>
 //        {/* Background gradient with clip-path */}
 //        <div>
 //         <div className='relative isolate '>
 //           <div
 //             aria-hidden='true'
 //             className='pointer-events-none absolute inset-x-0 -top-60 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 md:-top-80'>
 //             <div
 //               style={{
 //                 clipPath:
 //                   'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
 //               }}
 //               className='relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75'
 //             />
 //           </div>
 //         </div>
 //       </div>
 //       <div>
 //         <div
 //         className= 'mx-auto max-w-6xl px-6 lg:px-8 mb-5 mt-10'
 //         >
 //           <div className = '-m-2 rounded-xl bg-gray-900/5  p-2 ring-inset ring-gray-900/5 lg:rounded-5xl lg:p-4 lg:-m-4'>
 //           <Image className = "rounded-2xl shadow-2xl sm:pd-2 md:pd-4 lg:pd-6 bg-white"
 //             src = "/dashboard-preview.jpg"
 //           alt = "Dashboard Preview"
 //           width = {1440}
 //           height={868}
 //           />
 //         </div>
 //        <MaxWidthWrapper>
 //           <h1 className="mt-32 text-4xl font-bold">
 //             Start chatting with your documents right away!
 //           </h1>
 //           <p className="max-w-prose mt-5 text-zinc-600 sm:text-lg mb-10 mb-16 ">
 //             Upload various file types including PDFs, Word documents, and text files. Our system extracts and processes the content, making it ready for interaction.
 //           </p>
 //           <div>
 //         <ol className = "my-8 space-y-4 pt-8 md:flex md:space-y-0 md:space-x-6 lg:space-x-10 mb-32">
 //         <li className="md:flex-1">
 //         <div>
 //           <div className ='flex flex-col border-zinc-300 lg:border-2 mb-8 md:border-0 '></div>
 //           <span className='text-blue-700  font-bold mb-2'>
 //             Step-1
 //           </span>
 //           <h3 className="mt-2 text-lg font-semibold">
 //             Sign up and create an account
 //             </h3>
 //           <p className="mt-1 text-zinc-600">Either start out with a free account or <span><Link href="/signin"className='text-blue-700 underline'>sign in</Link></span> to pro account.</p>
 //         </div>
 //         </li>
 //         <li className="md:flex-1">
 //         <div>
 //         <div className ='flex flex-col border-zinc-300 lg:border-2 mb-8 md:border-0 '></div>
 //           <span className='text-blue-700  font-bold mb-2'>
 //             Step-2
 //           </span>
 //           <h3 className="mt-2 text-lg font-semibold">
 //             Upload your documents
 //             </h3>
 //           <p className="mt-1 text-zinc-600">We will
 //   process and extract the content from your files.
 //           </p>
 //         </div>
 //         </li>
 //         <li className="md:flex-1">
 //         <div>
 //         <div className ='flex flex-col border-zinc-300 lg:border-2 mb-8 md:border-0 '></div>
 //           <span className='text-blue-700  font-bold mb-2'>
 //             Step-3
 //           </span>
 //           <h3 className="mt-2 text-lg font-semibold">
 //             Start asking Questions
 //             </h3>
 //           <p className="mt-1 text-zinc-600">
 //             Interact with your documents and get instant answers powered by AI.
 //           </p>
 //         </div>
 //         </li>
 //       </ol>
 //         </div>
 //        </MaxWidthWrapper>
 //         </div>
 //       </div>
 //       <div>
 //         <div className='relative isolate'>
 //           <div
 //             aria-hidden='true'
 //             className='pointer-events-none absolute inset-x-0 -top-80 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 md:-top-80'>
 //             <div
 //               style={{
 //                 clipPath:
 //                   'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
 //               }}
 //               className='relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75'
 //             />
 //           </div>
 //         </div>
 //       </div>
 //       <div
 //         className='mx-auto max-w-6xl px-6 lg:px-8 mb-30'
 //       >
 //         <div className='-m-2 rounded-xl bg-gray-900/5 p-2 ring-inset ring-gray-900/5 lg:rounded-5xl lg:p-4 lg:-m-4'>
 //           <Image
 //             className="rounded-xl shadow-2xl sm:pd-2 md:pd-4 lg:pd-6 bg-white"
 //             src="/file-upload-preview.jpg"
 //             alt="Dashboard Preview"
 //             width={1440}
 //             height={868}
 //             quality={100}
 //           />
 //         </div>
 //       </div>
 //       </div>
 //   );
 // }
}),
"[project]/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1222724e._.js.map