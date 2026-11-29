import React from "react";
import Image from "next/image";
import Ilon from "@/public/ilon.webp";
import { MessageSquareDot, SendHorizontal } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <main className="w-full py-5 md:py-15 h-full bg-linear-to-b from-[#eee] to-[#E4CBFF] ">
      <div className="max-w-6xl w-full h-full grid grid-cols-1 lg:grid-cols-2 rounded-3xl bg-white/70 backdrop-blur-lg border border-white/70 p-10 mx-auto">
        <div className="w-full h-full flex flex-row items-center justify-between gap-5">
          <div className="flex flex-col items-start gap-2.5">
            <div className="w-full h-fit">
              <div className="w-fit h-fit flex items-center justify-center gap-1">
                <Image src={Ilon} alt="Logo_png" width={50} height={50} />
                <h1 className="font-bold text-2xl text-black">Ilon</h1>
              </div>
              <p className="mt-1.5 text-[#9e9d9d] font-light text-sm max-w-xs">
                Al-driven writing, formatting, and suggestions to make every
                resume job-ready.
              </p>
              <div className="w-full h-fit mb-10">
                <div className="w-full h-fit mx-auto flex my-4 relative max-w-md">
                  <div className="w-fit cursor-pointer h-fit absolute top-1/2 right-2 -translate-y-1/2 p-2.5 rounded-full bg-radial-[at_30%_30%] from-purple-600 to-violet-300 text-white">
                    <SendHorizontal size={16} color="white" />
                  </div>
                  <input
                    type="text"
                    placeholder="Type your requests or questions..."
                    className="bg-white w-full px-2.5 rounded-full py-2.5  shadow-lg shadow-black/10 text-black font-light text-base placeholder:text-gray-400 placeholder:font-light placeholder:text-base focus-within:border-blue-300  border border-transparent outline-none "
                  />
                </div>
              </div>{" "}
            </div>
          </div>
        </div>
        <div className="w-full h-full hidden sm:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          <div className="w-full h-full flex flex-col items-start justify-center gap-2.5">
            <h2 className="font-normal text-lg text-black">Resources</h2>
            <ul className="flex flex-col gap-2.5">
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resumes Examples </Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Cover Examples</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resumes Tips</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resumes Guides</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Career Advices</Link>
              </li>
            </ul>
          </div>
          <div className="w-full h-full flex flex-col items-start justify-center gap-2.5">
            <h2 className="font-normal text-lg text-black">Features</h2>
            <ul className="flex flex-col gap-2.5">
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resume Builder</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Cover Letter Builder</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resume Scanner</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Resumes Templates</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Job matching tools</Link>
              </li>
            </ul>
          </div>
          <div className="w-full h-full flex flex-col items-start justify-center gap-2.5">
            <h2 className="font-normal text-lg text-black">Company</h2>
            <ul className="flex flex-col gap-2.5">
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>About Us</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Careers</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Contact Us</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Privacy Policy</Link>
              </li>
              <li className="w-full h-fit text-black/50 text-sm hover:text-black transition-all duration-300 ease-in-out">
                <Link href={"./"}>Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full h-fit lg:col-span-2 flex flex-row items-center justify-between gap-2.5 mt-5">
          <p className="text-black/50 text-xs md:text-lg">
            &copy; 2026 Ilon All rights reserved.
          </p>
          <a
            href="mailto:support@blingalonga@gmail.com"
            className="text-black/50 text-xs md:text-lg hover:text-black transition-all duration-300 ease-in-out"
          >
            support@blingalonga@gmail.com
          </a>
        </div>
      </div>
    </main>
  );
};
