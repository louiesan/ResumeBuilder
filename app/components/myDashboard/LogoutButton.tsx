"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut()}
      className="border border-[#2C2E2D] text-[#2C2E2D] font-normal w-25 h-8 rounded-full cursor-pointer hover:bg-red-200 hover:border-red-300 hover:text-red-400 transition-all duration-300 ease-in-out "
    >
      Log out
    </button>
  );
}
