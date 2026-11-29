import humanTpng from "@/public/humanTpng.webp";
import { Camera, CloudLightningIcon, Paperclip } from "lucide-react";
import Image from "next/image";
import { Outfit } from "next/font/google";
import Link from "next/link";
const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const Feautures = () => {
  return (
    <main
      id="expertise"
      className={`w-full h-full  bg-white ${outfit.className} ${outfit.style}  `}
    >
      <div className="min-h-screen max-w-6xl mx-auto md:grid flex flex-col-reverse md:grid-cols-2 gap-2.5 py-20 px-2 md:px-0">
        <div className="w-full h-full relative p-2.5 bg-linear-to-b from-[#000b55] via-[#0c0029] to-[black] md:from-[#DDC1FF] rounded-3xl md:to-[#E9DFF8] overflow-hidden place-content-end content-end">
          <Image
            src={humanTpng}
            alt="human_png"
            className="w-full h-full hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 "
          />
          <div className="w-full h-fit flex flex-col items-center justify-center px-2.5 md:max-w-sm md:mx-auto gap-4 md:mb-10">
            <div className="w-full md:w-fit h-fit flex flex-nowrap items-center justify-start gap-2 rounded-full bg-white/25 z-5 p-3 backdrop-blur-lg drop-shadow-black drop-shadow-lg">
              <div className="w-fit h-fit p-2.5 rounded-full bg-white text-black">
                <Camera size={20} color="black" />
              </div>
              <p className="text-white font-normal text-sm px-1.5">
                {" "}
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              </p>
            </div>
            <div className="w-full md:w-fit h-fit flex flex-nowrap items-center justify-start gap-2 rounded-full bg-white/25 z-5 p-3 md:scale-110 backdrop-blur-lg drop-shadow-black drop-shadow-lg">
              <div className="w-fit h-fit p-2.5 rounded-full bg-white text-black">
                <Camera size={20} color="black" />
              </div>
              <p className="text-white font-normal text-sm px-1.5">
                {" "}
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              </p>
            </div>
            <div className="w-full md:w-fit h-fit flex flex-nowrap items-center justify-start gap-2 rounded-full bg-white/25 z-5 p-3 backdrop-blur-lg drop-shadow-black drop-shadow-lg">
              <div className="w-fit h-fit p-2.5 rounded-full bg-white text-black">
                <Camera size={20} color="black" />
              </div>
              <p className="text-white font-normal text-sm px-1.5">
                {" "}
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              </p>
            </div>
          </div>
        </div>
        <div className="w-full h-full p-2.5 ">
          <h2 className="text-transparent bg-clip-text mb-6 bg-linear-to-br from-[black] from-0%  to-[silver] to-130% text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal capitalize">
            Let's Create Smarter resumes Together, Using a helpfull AI tool, See
            more here :
          </h2>
          <p className="text-[#9e9d9d] font-light text-lg my-8">
            Build job-winning resumes in minutes with our AI-powered resume
            builder.
          </p>
          <Link
            href={"/myDashboard"}
            className="w-fit h-fit mb-8 px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-black text-white cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
          >
            Get Started
          </Link>
          <div className="w-full h-fit grid grid-cols-1 md:grid-cols-2 gap-2.5 ">
            <div className="bg-[#F6F6F6] border border-[#1414145a] drop-shadow-lg drop-shadow-[#1414145a]  rounded-2xl p-4">
              <div className="w-fit h-fit p-4 rounded-full bg-radial-[at_40%_30%] from-[#2EBA38] to-[#5eff6e] text-white">
                <Paperclip size={25} color="white" />
              </div>
              <h2 className="text-black text-xl font-normal capitalize mt-2.5">
                Smarter Resumes
              </h2>
              <p className="mt-1.5 text-[#9e9d9d] font-light text-sm ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <div className="bg-[#F6F6F6] border border-[#1414145a] drop-shadow-lg drop-shadow-[#1414145a]  rounded-2xl p-4">
              <div className="w-fit h-fit p-4 rounded-full bg-radial-[at_40%_30%] from-[#2EBA38] to-[#5eff6e] text-white">
                <CloudLightningIcon size={25} color="white" />
              </div>
              <h2 className="text-black text-xl font-normal capitalize mt-2.5">
                Fast Creation
              </h2>
              <p className="mt-1.5 text-[#9e9d9d] font-light text-sm ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
