"use client";

import { Code2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

interface PersonalInfo {
  fullName?: string;
  profession?: string;
  phone?: string;
  email?: string;
  location?: string;
  linkedin?: string;
  website?: string;
  image?: string | File | Blob;
}

interface EducationItem {
  degree: string;
  field: string;
  gpa: string;
  institution: string;
  graduateDate: string;
}

interface ExperienceItem {
  position: string;
  company: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string | string[];
}

interface ProjectItem {
  name: string;
  type: string;
  description?: string | string[];
}

interface ResumeData {
  personalInfo?: PersonalInfo;
  professionalSummary?: string;
  educations?: EducationItem[];
  skills?: string[];
  languages?: string[];
  experiences?: ExperienceItem[];
  projects?: ProjectItem[];
  isRemoved: boolean;
}

interface TemplateProps {
  data: ResumeData;
  accentColor?: string;
}

export const TechDeveloper = ({
  data,
  accentColor = "#14b8a6",
}: TemplateProps) => {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(Number(year), Number(month) - 1).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "short",
      },
    );
  };

  const renderLines = (desc?: string | string[]) => {
    if (!desc) return [];
    return Array.isArray(desc)
      ? desc
      : desc
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
  };

  const contacts = [
    { icon: Mail, value: data.personalInfo?.email },
    { icon: Phone, value: data.personalInfo?.phone },
    { icon: MapPin, value: data.personalInfo?.location },
    { icon: FaLinkedin, value: data.personalInfo?.linkedin },
    { icon: Globe, value: data.personalInfo?.website },
  ].filter((item) => item.value);

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-slate-950 text-slate-100 shadow-[0_30px_90px_rgba(15,23,42,0.35)] ring-1 ring-white/10">
      <div className="bg-linear-to-r from-slate-950 via-slate-900 to-slate-800 px-8 py-7 sm:px-10">
        <div className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
          <Code2 className="size-4" /> Tech Developer Profile
        </div>

        <div className="flex gap-6 flex-row items-center justify-between">
          <div className="flex flex-col gap-5">
            <div className="relative">
              <div
                className="absolute w-32 h-32 -inset-1 rounded-3xl blur-sm"
                style={{ background: accentColor }}
              />
              {data?.personalInfo?.image && data.personalInfo.image !== "" ? (
                data.isRemoved ? (
                  <CldImage
                    src={data?.personalInfo?.image}
                    alt="Profile"
                    width={128}
                    gravity="face"
                    crop="auto"
                    height={128}
                    removeBackground
                    className="relative h-32 w-32 rounded-3xl border border-white/10 object-cover shadow-2xl"
                  />
                ) : (
                  <CldImage
                    src={data?.personalInfo?.image}
                    alt="Profile"
                    width={128}
                    gravity="face"
                    crop="auto"
                    height={128}
                    className="relative h-32 w-32 rounded-3xl border border-white/10 object-cover shadow-2xl"
                  />
                )
              ) : (
                <div
                  className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-white/10 bg-slate-900 text-4xl font-semibold shadow-2xl"
                  style={{ color: accentColor }}
                >
                  {data.personalInfo?.fullName?.charAt(0) || "T"}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.38em] text-slate-400">
                Developer Resume
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {data.personalInfo?.fullName || "Your Name"}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                {data.personalInfo?.profession || "Tech Developer"}
              </p>
            </div>
          </div>
          {/* flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 */}
          <div className="grid gap-1 rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm grid-cols-1">
            {data.personalInfo?.email ? (
              <div className="flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 text-xs">
                <Mail size={15} style={{ color: accentColor }} />
                <Link href={`mailto:${data.personalInfo.email}`}>
                  {data.personalInfo.email.split("@")[0].length >= 15
                    ? data.personalInfo.email.split("@")[0].slice(0, 15)
                    : data.personalInfo.email.split("@")[0]}
                </Link>
              </div>
            ) : null}
            {data.personalInfo?.phone ? (
              <div className="flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 text-xs">
                <Phone size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.phone}</span>
              </div>
            ) : null}
            {data.personalInfo?.location ? (
              <div className="flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 text-xs">
                <MapPin size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.location}</span>
              </div>
            ) : null}
            {data.personalInfo?.linkedin ? (
              <div className="flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 text-xs">
                <span style={{ color: accentColor }}>
                  <FaLinkedin size={15} />
                </span>
                <Link href={data.personalInfo.linkedin} target="_blank">
                  {data.personalInfo.linkedin
                    .split("/")
                    .at(-2)
                    ?.split("-")
                    .join("").length! >= 18
                    ? data.personalInfo.linkedin
                        .split("/")
                        .at(-2)
                        ?.split("-")
                        .join("")
                        .slice(0, 18) + "..."
                    : data.personalInfo.linkedin
                        .split("/")
                        .at(-2)
                        ?.split("-")
                        .join("")}
                </Link>
              </div>
            ) : null}
            {data.personalInfo?.website ? (
              <div className="flex items-center gap-2 rounded-2xl bg-slate-900/60 px-4 py-3 ring-1 ring-white/10 text-xs">
                <Globe size={15} style={{ color: accentColor }} />
                <Link href={data.personalInfo.website}>
                  {data.personalInfo.website.length > 21
                    ? data.personalInfo.website.slice(0, 21) + "..."
                    : data.personalInfo.website}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-0 bg-slate-50 lg:grid-cols-[1.3fr_0.95fr]">
        <main className="space-y-6 px-8 py-8 sm:px-10">
          {data.professionalSummary && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  About
                </h2>
              </div>
              <p className="text-slate-700 leading-7 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Experience
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500">
                  Production • API • UI
                </span>
              </div>

              <div className="space-y-4">
                {data.experiences.map((exp, index) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm"
                  >
                    <div className="flex gap-2 flex-row items-center justify-between">
                      <div className="w-full h-fit">
                        <h3 className="text-lg font-semibold text-slate-950">
                          {exp.position}
                        </h3>
                        <p
                          className="mt-1 font-medium"
                          style={{ color: accentColor }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 w-full h-full gap-1.5 flex flex-col items-center justify-center">
                        <span>{formatDate(exp.startDate)} </span>{" "}
                        <span>
                          {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                        </span>
                      </p>
                    </div>

                    {renderLines(exp.description).length > 0 && (
                      <div
                        className="mt-4 space-y-2 border-l-2 pl-4"
                        style={{ borderColor: accentColor }}
                      >
                        {renderLines(exp.description).map((line, lineIndex) => (
                          <p
                            key={lineIndex}
                            className="text-sm leading-6 text-slate-700 whitespace-pre-line wrap-break-word break-all"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {data.projects && data.projects.length > 0 && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Projects
              </h2>

              <div className="grid gap-4">
                {data.projects.map((proj, index) => (
                  <article
                    key={index}
                    className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/80"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-base font-semibold text-slate-950">
                        {proj.name}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                        {proj.type}
                      </span>
                    </div>

                    {renderLines(proj.description).length > 0 && (
                      <div className="mt-3 space-y-2">
                        {renderLines(proj.description).map(
                          (line, lineIndex) => (
                            <p
                              key={lineIndex}
                              className="text-sm leading-6 text-slate-700 whitespace-pre-line wrap-break-word break-all"
                            >
                              {line}
                            </p>
                          ),
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="space-y-4 bg-slate-100 px-8 py-8">
          {data.skills && data.skills.length > 0 && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full border px-3 py-1.5 text-sm font-medium"
                    style={{
                      borderColor: `${accentColor}40`,
                      backgroundColor: `${accentColor}12`,
                      color: accentColor,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
          {data.languages && data.languages.length > 0 && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Languages
              </h2>

              <div className="flex flex-wrap gap-2">
                {data.languages.map((language, index) => (
                  <span
                    key={index}
                    className="rounded-full border px-3 py-1.5 text-sm font-medium"
                    style={{
                      borderColor: `${accentColor}40`,
                      backgroundColor: `${accentColor}12`,
                      color: accentColor,
                    }}
                  >
                    {language}
                  </span>
                ))}
              </div>
            </section>
          )}

          {data.educations && data.educations.length > 0 && (
            <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Education
              </h2>

              <div className="space-y-4">
                {data.educations.map((edu, index) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-4 ">
                    <p className=" text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {edu.field}
                    </p>
                    <h3 className="font-semibold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className=" text-sm text-slate-600">{edu.institution}</p>
                    <p className="mt-1 text-sm text-slate-700">
                      GPA: {edu.gpa}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {formatDate(edu.graduateDate)}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
              Stack Signal
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <p>Frontend systems with React and Tailwind CSS</p>
              <p>
                API integration, deployment workflow, and clean UI engineering
              </p>
              <p>Designed for developer-first hiring screens</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
