import { ResumePreview } from "@/app/components/builder/ResumePreview";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const internalRequest = (await headers()).get("x-internal-request");

  if (internalRequest !== process.env.INTERNALREQUESTCODE) {
    throw new Error("NOT AUTHORIZED!");
  }

  console.log("INTERNAL REQUEST CODE MATCHED, PROCEEDING TO FETCH RESUME DATA");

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
  return (
    <main className="w-full h-full min-h-screen max-w-6xl mx-auto">
      <ResumePreview data={resume} />
    </main>
  );
}
