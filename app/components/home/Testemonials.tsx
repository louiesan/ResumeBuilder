import { ArrowRight } from "lucide-react";
import Image from "next/image";
import React from "react";

export const Testemonials = () => {
  type cards = {
    image: string;
    name: string;
    handle: string;
  };
  const cardsData = [
    {
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      name: "Briar Martin",
      handle: "@neilstellar",
    },
    {
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      name: "Avery Johnson",
      handle: "@averywrites",
    },
    {
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
      name: "Jordan Lee",
      handle: "@jordantalks",
    },
    {
      image:
        "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
      name: "Avery Johnson",
      handle: "@averywrites",
    },
  ];

  const Cards = ({ cards }: { cards: cards }) => (
    <div
      id="testimonials"
      className="w-72 p-4 rounded-lg bg-white hover:shadow-lg hover:shadow-black/20 transition-all ease-in-out mx-4 shrink-0 scroll-mt-60"
    >
      <div className="w-full h-fit flex items-center justify-start gap-1.5 mb-4">
        <Image
          width={40}
          height={40}
          src={cards.image}
          alt={`${cards.name}_png`}
          className="rounded-full "
        />
        <div className="w-fit h-fit flex-col items-start justify-start gap-1">
          <div className="w-fit flex items-center gap-1">
            <p className="text-lg font-normal text-slate-800">{cards.name}</p>
            <svg
              className="mt-0.5 fill-blue-500"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z"
              />
            </svg>
          </div>
          <span className="text-sm font-light text-[#9e9d9d] ">
            {cards.handle}
          </span>
        </div>
      </div>
      <p className="text-black font-light text-base ">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Optio
        architecto perspiciatis quod, neque quo pariatur.
      </p>
    </div>
  );

  return (
    <main className="w-full min-h-screen h-full bg-[#eee] ">
      <div className="max-w-6xl mx-auto w-full h-full py-10 px-2.5 ">
        <div className="w-full h-fit flex-wrap md:flex-nowrap flex items-center justify-between gap-2.5 mb-5">
          <h2 className="text-transparent bg-clip-text max-w-140 md:leading-13 md:mb-6 bg-linear-to-br from-[black] from-0%  to-[silver] to-130% text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-normal capitalize">
            Real Users. Real Results Smarter Resumes with Ilon AI
          </h2>
          <p className="text-[#9e9d9d] font-normal text-sm md:my-8 max-w-xs">
            Discover how Ilon's Al-powered resume builder helped real users
            create standout resumes and land interviews faster than ever
          </p>
        </div>
        <div className="w-full h-fit max-w-5xl mx-auto relative overflow-x-hidden">
          <div className="relative w-full h-fit flex flex-row transform-gpu items-center min-w-[200%] pt-10 pb-5 rowAnimation overflow-x-hidden">
            {cardsData.map((card, index) => (
              <Cards key={index} cards={card} />
            ))}
          </div>
          <div className="absolute pointer-events-none z-10 w-20 md:w-40 h-full top-0 right-0 bg-linear-to-l from-[#eee] to-transparent" />
        </div>
        <div className="w-full h-fit max-w-5xl mx-auto relative overflow-x-hidden">
          <div className="relative w-full h-fit flex flex-row items-center transform-gpu py-5 rowAnimationReverse  min-w-[200%] pb-10 overflow-x-hidden">
            {cardsData.reverse().map((card, index) => (
              <Cards key={index} cards={card} />
            ))}
          </div>
          <div className="absolute pointer-events-none z-10 w-20 md:w-40 h-full top-0 right-0 bg-linear-to-l from-[#eee] to-transparent" />
        </div>
        <div className="w-full h-fit flex-wrap md:flex-nowrap flex items-center justify-between gap-2.5">
          <div className="w-fit flex items-center justify-center gap-2.5 max-w-md">
            {" "}
            <h2 className="text-transparent bg-clip-text bg-linear-to-br from-[black] from-0%  to-purple-800 to-130% text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-normal capitalize">
              4.8/5
            </h2>
            <p className="text-black text-sm">
              47000+ happy customers based on complement and customer reviews on
              Papercoo
            </p>
          </div>
          <button className="w-fit h-fit px-6 py-3 flex items-center justify-center gap-1 rounded-full bg-radial-[at_30%_50%] from-black to-[#161616] text-white cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">
            Read more reviews <ArrowRight size={20} color="white" />
          </button>
        </div>
      </div>
    </main>
  );
};
