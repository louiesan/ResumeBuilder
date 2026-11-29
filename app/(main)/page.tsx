import Image from "next/image";
import { HeroPage } from "../components/home/HeroPage";
import { Feautures } from "../components/home/Feautures";
import { RequestSection } from "../components/home/RequestSection";
import { Examples } from "../components/home/Examples";
import { Testemonials } from "../components/home/Testemonials";
import { Footer } from "../components/home/Footer";

export default function Home() {
  return (
    <div className="w-full h-full">
      <HeroPage />
      <Feautures />
      <RequestSection />
      <Examples />
      <Testemonials />
      <Footer />
    </div>
  );
}
