"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Ilon from "@/public/ilon.webp";
import { Outfit } from "next/font/google";
import Link from "next/link";
import {
  Compass,
  Dock,
  HomeIcon,
  Menu,
  Paperclip,
  TestTubes,
  X,
} from "lucide-react";

const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const styles = {
    transform: isMenuOpen ? "translateY(0%)" : "translateY(-150%)",
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);
  return (
    <>
      <header
        className={`w-full h-20 bg-[#100124] z-95 text-white ${outfit.className} ${outfit.style}`}
      >
        <div className="hidden w-full h-full max-w-6xl mx-auto md:flex items-center justify-between ">
          <div className="w-fit h-fit flex items-center justify-center gap-1">
            <Image src={Ilon} alt="Logo_png" width={50} height={50} />
            <h1 className="font-bold text-2xl">Ilon</h1>
          </div>
          <ul className="w-fit h-fit flex items-center justify-center gap-4 font-normal">
            <Link href={`#home`}>
              <li className="text-white">Home</li>
            </Link>
            <Link href={`#expertise`}>
              <li className="text-white">Expertise</li>
            </Link>{" "}
            <Link href={`#about`}>
              <li className="text-white">About</li>
            </Link>
            <Link href={`#examples`}>
              <li className="text-white">Examples</li>
            </Link>{" "}
            <Link href={`#testimonials`}>
              <li className="text-white">Testemonials</li>
            </Link>
          </ul>
          <div className="w-fit h-fit flex flex-nowrap items-center justify-center gap-1.5">
            <Link
              href={"/myDashboard"}
              className="text-white font-normal bg-linear-to-br from-[#964FEA] to-[#C974F6] rounded-full px-4 py-2 cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Get Started
            </Link>
          </div>
        </div>
        <div className="md:hidden flex flex-row items-center justify-between p-2.5">
          <div className="w-fit h-fit flex items-center justify-center gap-1">
            <Image src={Ilon} alt="Logo_png" width={50} height={50} />
            <h1 className="font-bold text-2xl">Ilon</h1>
          </div>
          <div className="w-fit h-fit flex flex-nowrap items-center justify-center gap-1.5">
            <Link
              href={"/myDashboard"}
              className="text-white font-normal bg-linear-to-br from-[#964FEA] to-[#C974F6] rounded-full px-4 py-2 cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Get Started
            </Link>
            <button
              onClick={() => setIsMenuOpen((pre) => !pre)}
              className="w-fit h-fit cursor-pointer"
            >
              {isMenuOpen ? (
                <X size={24} color="white" />
              ) : (
                <Menu size={24} color="white" />
              )}
            </button>
          </div>
        </div>
      </header>
      <div
        style={styles}
        className="absolute w-full h-full left-0 mt-20  z-100 p-4 mx-auto bg-[#150c35bb] backdrop-blur-md drop-shadow-white/10 drop-shadow-md transition-all duration-500 ease-in-out"
      >
        <ul className="w-full h-fit flex flex-col items-start justify-center gap-4 font-normal">
          <Link onClick={() => setIsMenuOpen(false)} href={`#home`}>
            <li className="text-white text-xl font-medium flex items-start gap-1.5 justify-center">
              <HomeIcon size={24} /> Home
            </li>
          </Link>{" "}
          <Link onClick={() => setIsMenuOpen(false)} href={`#expertise`}>
            <li className="text-white text-xl font-medium flex items-start gap-1.5 justify-center">
              <Compass size={24} /> Expertise
            </li>
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} href={`#about`}>
            <li className="text-white text-xl font-medium flex items-start gap-1.5 justify-center">
              <Paperclip size={24} /> About
            </li>
          </Link>{" "}
          <Link onClick={() => setIsMenuOpen(false)} href={`#examples`}>
            <li className="text-white text-xl font-medium flex items-start gap-1.5 justify-center">
              <Dock size={24} /> Examples
            </li>
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} href={`#testimonials`}>
            <li className="text-white text-xl font-medium flex items-start gap-1.5 justify-center">
              <TestTubes size={24} /> Testemonials
            </li>
          </Link>
        </ul>
      </div>
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="absolute w-full h-full z-99"
        />
      )}
    </>
  );
};
