import { auth } from "@/auth";
import { ResumeCard } from "../components/myDashboard/ResumeCard";
import { ResumeComponents } from "../components/myDashboard/ResumeComponents";
import { dummyResumeData } from "@/assets/assets";
import prisma from "@/lib/prisma";
export default async function page() {
  const session = await auth();
  if (session?.user) {
    console.log("Authenticated!", session);
  } else {
    console.log("not Authenticated", session);
  }
  const user = session?.user;

  const resumes = await prisma.resume.findMany({
    where: {
      userId: user?.id,
    },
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
  console.log(resumes);
  console.log(session?.user?.id);

  return (
    <main className="w-full h-fit">
      <div className="w-full max-w-6xl h-full mx-auto my-5">
        <ResumeComponents userId={session?.user?.id!} />
        <div className="w-[calc(100%-10px*2)] sm:w-80 h-px bg-[#D3D5D7] backdrop-blur-lg my-5 mx-2.5 sm:ml-2.5" />
        <ResumeCard Resumes={resumes} />
      </div>
    </main>
  );
}
