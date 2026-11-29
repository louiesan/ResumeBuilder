import { Outfit } from "next/font/google";
import innovative from "@/public/innovativeTpng.webp";
import techFreindly from "@/public/TechTpng.webp";
import boldImpact from "@/public/simpleTpng.webp";
import minimalist from "@/public/minimalistTpng.webp";
import Image from "next/image";
import Link from "next/link";
const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const ExampleCards = [
  {
    title: "Innovative Resume ",
    pickedBy: 2500,
    img: innovative,
    bg: "bg-[#38BB3F]",
  },
  {
    title: "Tech Friendly Resume",
    pickedBy: 2500,
    img: techFreindly,
    bg: "bg-[#ED3938]",
  },
  {
    title: "Bold Impact Resume ",
    pickedBy: 2500,
    img: boldImpact,
    bg: "bg-[#FB9435]",
  },
  {
    title: "Minimalist Focus",
    pickedBy: 2500,
    img: minimalist,
    bg: "bg-[#268FEB]",
  },
];

export const Examples = () => {
  return (
    <main
      id="examples"
      className={`min-h-screen w-full h-full bg-linear-to-b from-[#1A033F] via-[#0E0E0E] to-[#45365D]  ${outfit.className} ${outfit.style}`}
    >
      <div
        className="mx-auto w-full h-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-2.5 py-10
      "
      >
        <div className="w-full h-full flex flex-col justify-between gap-2.5 px-2.5">
          <div className="w-full h-fit">
            <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-[70px] leading-[1.1em] font-light capitalize text-white mb-4">
              Build Your Standout Resume with a User-loved Template Style
            </h2>
            <p className="text-white font-light text-xs sm:text-sm ">
              Create a resume that shiines using professionally designed
              templates lved by thousands-- perfect fpr grabbing recruiter
              attention and lnading interviews
            </p>
          </div>
          <Link
            href={"/myDashboard"}
            className="w-fit h-fit mb-8 px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-white text-black cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
          >
            Get Started
          </Link>
        </div>
        <div className="w-full h-full min-h-[80vh] grid grid-cols-2 gap-2 ">
          {ExampleCards.map((card, index) => (
            <div
              key={index}
              className="w-full h-full p-1.5 rounded-3xl bg-white/10"
            >
              <div
                className={`w-full h-full ${card.bg} rounded-3xl relative p-2.5 overflow-hidden`}
              >
                <h2 className="text-white font-normal text-[19px] sm:text-2xl md:text-3xl lg:text-4xl text-left my-2.5">
                  {card.title}
                </h2>
                <p className="text-white font-light text-sm">
                  {" "}
                  Picked By: {card.pickedBy}
                </p>
                <Image
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full lg:w-fit lg:h-fit relative rounded-2xl -bottom-7.5"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
