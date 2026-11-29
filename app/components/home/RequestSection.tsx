import { MessageSquareDot, SendHorizontal, ScrollText } from "lucide-react";
import { Outfit } from "next/font/google";
const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const OffersSection = [
  {
    h2: "Create New Resume",
    p: "Create a new resume from scratch using our AI-powered tool. Just input your information and let the AI generate a professional resume for you.",
    bg: "bg-radial-[at_30%_30%] from-purple-600 to-violet-300",
    faded: "bg-purple-600/10",
  },
  {
    h2: "Upload Existing Resume",
    p: "Upload your existing resume and let our AI enhance it with professional improvements.",
    bg: "bg-radial-[at_30%_30%] from-red-600 to-red-300",
    faded: "bg-red-600/10",
  },
  {
    h2: "Check Resume Score",
    p: " Get a detailed analysis of your resume's strengths and weaknesses, and receive actionable feedback to improve it.",
    bg: "bg-radial-[at_30%_30%] from-yellow-600 to-yellow-300",
    faded: "bg-yellow-600/10",
  },
  {
    h2: "Explore Resume Templates",
    p: "Browse our collection of professionally designed resume templates and find the perfect fit for your background.",
    bg: "bg-radial-[at_30%_30%] from-green-600 to-green-300",
    faded: "bg-green-600/10",
  },
  {
    h2: "Manage All Documents",
    p: "Keep all your resumes, cover letters, and other job application documents organized in one place for easy access.",
    bg: "bg-radial-[at_30%_30%] from-yellow-600 to-yellow-300",
    faded: "bg-yellow-600/10",
  },
];

export const RequestSection = () => {
  return (
    <main
      id="about"
      className={`w-full h-full bg-[#f7f7f7] ${outfit.className} ${outfit.style} content-center place-content-center px-2 `}
    >
      <div className="min-h-screen max-w-6xl mx-auto py-10 ">
        <h2 className="text-transparent bg-clip-text text-center bg-linear-to-br from-[black] from-0%  to-[silver] to-120% text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal capitalize">
          Build Standout Resumes.
        </h2>
        <h2 className="text-transparent bg-clip-text text-center mb-6 bg-linear-to-br from-[black] from-0%  to-[silver] to-120% text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal capitalize">
          Land Your Dream Job Faster.
        </h2>
        <p className="text-lg text-gray-700 font-light my-5 text-center">
          Create a professional resume in minutes with our AI-powered tool.
        </p>
        <div className="w-full h-fit mb-10">
          <div className="w-full h-fit mx-auto flex my-4 relative max-w-md px-1.5">
            <div className="w-fit h-fit absolute top-1/2 left-2 -translate-y-1/2 p-2.5 rounded-full bg-[#eee] text-black">
              <MessageSquareDot size={16} color="black" />
            </div>
            <div className="w-fit cursor-pointer h-fit absolute top-1/2 right-2 -translate-y-1/2 p-2.5 rounded-full bg-radial-[at_30%_30%] from-purple-600 to-violet-300 text-white">
              <SendHorizontal size={16} color="white" />
            </div>
            <input
              type="text"
              placeholder="Type your requests or questions..."
              className="bg-white w-full pl-10 rounded-full py-2.5 text-black font-light text-base placeholder:text-gray-400 placeholder:font-light placeholder:text-base focus-within:border-blue-300  border border-transparent outline-none "
            />
          </div>
        </div>
        <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 ">
          {OffersSection.map((offer, index) => (
            <div
              key={index}
              className="bg-white drop-shadow-black/20 drop-shadow-sm rounded-4xl p-4"
            >
              <div className={`w-fit h-fit p-2.5 ${offer.faded} rounded-full`}>
                <div
                  className={`w-fit h-fit p-2 rounded-full ${offer.bg} text-white`}
                >
                  <ScrollText size={25} color="white" />
                </div>
              </div>
              <h2 className="text-black text-xl font-normal capitalize mt-2.5">
                {offer.h2}
              </h2>
              <p className="mt-1.5 text-[#9e9d9d] font-light text-sm ">
                {offer.p}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
