import prisma from "@/lib/prisma";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { ResumePreview } from "../../components/builder/ResumePreview";
import { ResumeSpreview } from "../../components/builder/ResumeSpreview";
import { FcLeft } from "react-icons/fc";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const resume = await prisma.resume.findUnique({
    where: { id: parseInt(id) },
    select: {
      id: true,
      userId: true,
      title: true,
      isRemoved: true,
      professionalSummary: true,
      isPublic: true,
      skills: true,
      languages: true,
      template: true,
      accentColor: true,
      createdAt: true,
      updatedAt: true,
      user: true,
      personalInfo: true,
      experiences: true,
      educations: true,
      projects: true,
    },
  });

  if (!resume || !resume?.isPublic)
    return (
      <main className="w-full h-full min-h-screen max-w-6xl mx-auto flex flex-col items-center  justify-center gap-2.5 lg:p-0 p-5">
        <h1 className="w-fit h-fit text-4xl sm:text-4xl md:text-6xl lg:text-8xl font-semibold text-slate-900 mb-15">
          NOT FOUND !
        </h1>
        <p className="w-fit h-fit text-black text-lg text-center md:text-xl font-normal hover:text-blue-400 capitalize transition-all duration-300 ease-in-out mb-10">
          Sorry, but seems that the page you're looking for is not available !
        </p>
        <Ripples size="150" speed="3" color="#00bfff" />{" "}
        <Link
          href={"/"}
          className="w-fit h-fit px-5 py-3  ease-in-out flex flex-row flex-nowrap items-center justify-center  gap-2 rounded-full text-black text-xl cursor-pointer bg-indigo-200/10 z-0 backdrop-blur-lg relative before:absolute before:w-full before:h-full overflow-hidden before:bg-linear-to-br before:from-indigo-400/30 before:via-rose-300/30 before:to-purple-800/30 before:bg-size-[200%,auto] before:opacity-60 before:-z-1 before:animate-glow before:transition-all before:ease-in-out before:duration-500 mt-5"
        >
          <ArrowLeft size={26} />
          GO BACK HOME
        </Link>
      </main>
    );

  return (
    <main className="w-fit max-w-6xl flex flex-col lg:block mx-auto h-full min-h-min md:min-h-[200vh] lg:min-h-screen p-10 md:p-20 over bg-white">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-black text-center capitalize mb-5 lg:mb-10">
        {resume.title}'s Resume!
      </h2>
      <div className="w-full h-full relative bg-white lg:hidden min-h-screen sm:min-h-[180vh]">
        <ResumeSpreview data={resume} />
      </div>{" "}
      <ResumePreview data={resume} />
    </main>
  );
}
