"use server";
import { Header } from "@/app/components/builder/Header";
import { ResumeBuilder } from "@/app/components/builder/ResumeBuilder";
import { Resume } from "@/app/generated/prisma/client";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { TResume } from "@/lib/zod";
import { notFound } from "next/navigation";

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  const userId = session?.user?.id;
  const resume = await prisma.resume.findUnique({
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
      personalInfo: true,
      experiences: true,
      educations: true,
      projects: true,
    },
    where: {
      id: parseInt(id),
    },
  });
  if (!resume) notFound();

  const resumeData: TResume & Pick<Resume, "id"> = {
    id: resume.id,
    userId: resume.userId,
    title: resume.title,
    isRemoved: resume.isRemoved,
    professionalSummary: resume.professionalSummary ?? "",
    isPublic: resume.isPublic,
    skills: resume.skills,
    languages: resume.languages,
    template: resume.template,
    accentColor: resume.accentColor,
    createdAt: resume.createdAt,
    updatedAt: resume.updatedAt,
    personalInfo: resume.personalInfo
      ? {
          fullName: resume.personalInfo.fullName,
          email: resume.personalInfo.email,
          phone: resume.personalInfo.phone,
          location: resume.personalInfo.location,
          profession: resume.personalInfo.profession,
          linkedin: resume.personalInfo.linkedin ?? undefined,
          website: resume.personalInfo.website ?? undefined,
          image: resume.personalInfo.image ?? undefined,
          resumeId: String(resume.personalInfo.resumeId),
        }
      : {
          fullName: "",
          email: "",
          phone: "",
          location: "",
          profession: "",
        },
    experiences: resume.experiences.map((experience) => ({
      id: String(experience.id),
      resumeId: String(experience.resumeId),
      company: experience.company,
      position: experience.position,
      description: experience.description,
      startDate: experience.startDate,
      endDate: experience.endDate ?? undefined,
      isCurrent: experience.isCurrent ?? undefined,
    })),
    educations: resume.educations.map((education) => ({
      id: String(education.id),
      resumeId: String(education.resumeId),
      institution: education.institution,
      degree: education.degree,
      field: education.field,
      graduationDate: education.graduationDate,
      gpa: education.gpa,
    })),
    projects: resume.projects.map((project) => ({
      id: String(project.id),
      resumeId: String(project.resumeId),
      name: project.name,
      type: project.type,
      description: project.description,
    })),
  };

  return (
    <main className="w-full h-full">
      <Header
        resume={{
          id: resume.id,
          title: resume.title,
          isPublic: resume.isPublic,
        }}
      />
      <ResumeBuilder resume={resumeData} resumeId={id} />
    </main>
  );
}
