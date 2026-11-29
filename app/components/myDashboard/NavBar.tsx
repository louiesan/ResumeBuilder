import Image from "next/image";
import Ilon from "@/public/ilon.webp";
import { auth } from "@/auth";
import LogoutButton from "./LogoutButton";

export default async function NavBar() {
  const session = await auth();
  const user_name = session?.user?.name;
  return (
    <header className="w-full h-fit p-2 bg-white  shadow-md shadow-black/10 ">
      <nav className="w-full h-fit mx-auto max-w-6xl flex items-center justify-between">
        <div className="w-fit h-fit flex items-center justify-center gap-0">
          <Image src={Ilon} alt="Logo_png" width={50} height={50} />
          <h1 className="font-bold text-2xl text-black">Ilon</h1>
        </div>
        <div className="w-fit h-fit flex items-center justify-center gap-2.5">
          <p className="text-[#2C2E2D] font-normal">Hi, {user_name}</p>
          <LogoutButton />
        </div>
      </nav>
    </header>
  );
}
