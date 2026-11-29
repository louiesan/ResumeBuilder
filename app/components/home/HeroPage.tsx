import hills from "@/public/hills.webp";
import resumes from "@/public/resumes.webp";
import Image from "next/image";
import { CirclePlay, Sparkles } from "lucide-react";
import { Outfit } from "next/font/google";
import Link from "next/link";
const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const HeroPage = () => {
  return (
    <main
      id="home"
      className={`w-full min-h-[90vh] lg:min-h-screen h-full relative  bg-radial-[at_50%_100%] md:bg-radial-[at_50%_70%] from-[#592B2D] via-[#100124] to-[#100124] ${outfit.className} ${outfit.style}`}
    >
      {" "}
      <Image
        src={hills}
        alt="hills_webp"
        className="w-full h-fit absolute bottom-0 left-0 z-5"
      />
      <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-2 max-w-6xl mx-auto relative ">
        <div className="w-full h-full place-content-center content-center place-self-center p-2 my-10 z-10 col-span-2 lg:col-span-1 flex flex-col lg:block">
          <h2 className="text-3xl sm:text-5xl md:text-[58px] font-normal text-white tracking-wide text-center lg:text-left leading-none my-5">
            Quick Resume Creation Using Smart <strong>AI</strong>
          </h2>
          <p className="text-white font-light text-sm  tracking-normal text-center lg:text-left my-5">
            Empower Developpers to create intelligent, fast and scalable
            websites using cutting-edgeAI tools designed for modern web
            developpmenet{" "}
          </p>
          <div className="w-full h-fit flex flex-wrap md:flex-nowrap items-center justify-center lg:justify-start gap-1">
            <span className="text-white font-normal px-2 py-1 rounded-full border-white/10 border bg-white/5 backdrop-blur-lg flex items-center justify-center gap-1">
              <Sparkles size={20} color={"#37BB40"} /> Instant Results
            </span>
            <span className="text-white font-normal px-2 py-1 rounded-full border-white/10 border bg-white/5 backdrop-blur-lg flex items-center justify-center gap-1">
              <Sparkles size={20} color={"#37BB40"} /> Profissional
            </span>
            <span className="text-white font-normal px-2 py-1 rounded-full border-white/10 border bg-white/5 backdrop-blur-lg flex items-center justify-center gap-1">
              <Sparkles size={20} color={"#37BB40"} /> Automated Writting
            </span>
          </div>
          <div className="w-full h-fit flex items-center justify-center lg:justify-start gap-5 my-5">
            <Link
              href={"/myDashboard"}
              className="w-fit h-fit px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-white text-black cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Get Started
            </Link>
            <button className="w-fit h-fit px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-black text-white cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">
              <CirclePlay size={20} color="white" /> Demo Soon
            </button>
          </div>
        </div>
        <div className="z-1 w-full h-full bg-white/5 rounded-4xl border-white/5 border p-2 backdrop-blur-lg ">
          <div className="w-full h-full bg-white/10 rounded-4xl border border-white/10 backdrop-blur-lg p-4 flex flex-col gap-2">
            <div className="w-full h-fit bg-linear-to-b from-[#c198ff] to-[#c5d5ff] rounded-4xl p-4 flex flex-col gap-2 justify-start items-start overflow-hidden relative">
              <h3 className="text-black font-normal whitespace-break-spaces text-2xl max-w-80">
                Create your perfect resume in a minutes with AI
              </h3>
              <p className="text-[#8b8396] font-light text-base max-w-60">
                Stand out, get noticed, and land interviews-- no writting skills
                needed, just input, click and shine!
              </p>
              <button className="w-fit h-fit px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-linear-to-br from-[#242324] via-[#21071c] to-[#370b35] cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">
                Get Started
              </button>
              <Image
                src={resumes}
                alt="resumes_webp"
                width={250}
                height={250}
                className="absolute -bottom-5 -right-5 hover:scale-105 hover:translate-y-1 transition-all duration-300 ease-in-out"
              />
            </div>
            <h2 className="text-white font-light text-2xl my-4 pl-2">
              Our Feautures
            </h2>
            {/* <div className="w-full h-fit bg-linear-to-b from-[#EBDEFF] to-[#FAF6FF] rounded-4xl p-4 flex flex-col gap-2 justify-start items-start overflow-hidden relative">
              <h3 className="text-black font-normal whitespace-break-spaces text-2xl">
                AI Enhanced Feauture, helps you enhancing your description !
              </h3>
              <p className="text-[#8b8396] font-light text-base ">
                Make your description more attractive and professional with AI,
                just input your description and let AI do the magic for you!
              </p>

            </div> */}
            <div className="w-full h-fit p-4 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg flex items-center justify-between gap-2.5">
              <span className="bg-linear-to-tr p-4 from-violet-400 to-violet-600 text-white rounded-full">
                <Sparkles size={25} color={"white"} />
              </span>
              <p className="text-white font-light text-2xl w-1/2">
                AI Enhanced Feauture
              </p>
              <Link
                href={"/myDashboard"}
                className="text-black font-light px-5 py-3 text-xl rounded-full bg-white cursor-pointer"
              >
                Try now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
