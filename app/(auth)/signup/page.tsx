"use client";
import Link from "next/link";
import { Outfit } from "next/font/google";
import { SignInGgl } from "@/app/components/auth/SignInGgl";
import { SignInGtb } from "@/app/components/auth/SignInGtb";
import { CredentialsSignUp } from "@/app/components/auth/CredentialsSignUp";
import { useState } from "react";
const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export default function page() {
  const [isSignIn, setIsSignIn] = useState(false);

  return (
    <div
      className={`w-full min-h-screen  lg:min-h-screen h-full place-content-center relative  bg-radial-[at_50%_100%] md:bg-radial-[at_50%_70%] from-[#592B2D] via-[#100124] to-[#100124] ${outfit.className} ${outfit.style}`}
    >
      <div className="w-full max-w-md mx-auto bg-white/6 border border-white/10 rounded-xl p-4 sm:p-10">
        <CredentialsSignUp
          isSignIn={isSignIn}
          loadingAction={(val) => setIsSignIn(true)}
        />{" "}
        <div className="w-full h-fit">
          <SignInGgl isSignIn={isSignIn} />
          <SignInGtb isSignIn={isSignIn} />
        </div>
        <p className="text-center font-light text-white text-lg ">
          Don't have an account,{" "}
          <Link
            className="text-orange-200 underline hover:text-orange-400 cursor-pointer transition-all duration-300 ease-in"
            href={"/signin"}
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
