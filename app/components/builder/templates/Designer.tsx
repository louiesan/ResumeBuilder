"use client";

import {
  Briefcase,
  GraduationCap,
  Globe,
  Mail,
  MapPin,
  Palette,
  Phone,
  Sparkles,
} from "lucide-react";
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
  institution: string;
  graduationDate: string;
  gpa?: string;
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

export const DesignerTemplate = ({
  data,
  accentColor = "#2563eb",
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

  const contactItems = [
    { icon: Mail, value: data.personalInfo?.email },
    { icon: Phone, value: data.personalInfo?.phone },
    { icon: MapPin, value: data.personalInfo?.location },
    { icon: FaLinkedin, value: data.personalInfo?.linkedin },
    { icon: Globe, value: data.personalInfo?.website },
  ].filter((item) => item.value);
  const fallbackInitial = data.personalInfo?.fullName?.charAt(0) || "D";

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-stone-200 bg-[#fcfaf7] shadow-[0_24px_80px_rgba(87,68,44,0.12)]">
      <header
        className="relative overflow-hidden px-8 py-8"
        style={{
          background:
            "linear-gradient(135deg, #34253f 0%, #5f4a7a 45%, #2d3748 100%)",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-1.5"
          style={{ background: accentColor }}
        />

        <div className="grid grid-cols-2 items-center justify-between gap-6">
          <div className="flex items-center gap-5 ">
            <div className="relative w-28 h-28 shrink-0">
              <div
                className="absolute -inset-1 rounded-3xl blur-sm"
                style={{ background: accentColor }}
              />
              {data.personalInfo?.image ? (
                data.isRemoved ? (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    width={112}
                    height={112}
                    gravity="face"
                    crop="auto"
                    removeBackground
                    className="relative h-28 w-28 rounded-3xl border border-white/10 object-cover shadow-2xl"
                  />
                ) : (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    width={112}
                    crop="auto"
                    height={112}
                    gravity="face"
                    className="relative h-28 w-28 rounded-3xl border border-white/10 object-cover shadow-2xl"
                  />
                )
              ) : (
                <div
                  className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-slate-900 text-3xl font-semibold shadow-2xl"
                  style={{ color: accentColor }}
                >
                  {fallbackInitial}
                </div>
              )}
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-400">
                <Palette className="size-4" /> Designer
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                {data.personalInfo?.fullName || "Your Name"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                {data.personalInfo?.profession || "Product Designer"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            {data.personalInfo?.email ? (
              <div className="w-max flex items-center gap-2 rounded-2xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10 text-xs">
                <Mail size={15} style={{ color: accentColor }} />
                <Link href={`mailto:${data.personalInfo.email}`}>
                  {data.personalInfo.email.split("@")[0].length >= 15
                    ? data.personalInfo.email.split("@")[0].slice(0, 15)
                    : data.personalInfo.email.split("@")[0]}
                </Link>
              </div>
            ) : null}
            {data.personalInfo?.phone ? (
              <div className="w-max flex items-center gap-2 rounded-2xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10 text-xs">
                <Phone size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.phone}</span>
              </div>
            ) : null}
            {data.personalInfo?.location ? (
              <div className="w-max flex items-center gap-2 rounded-2xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10 text-xs">
                <MapPin size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.location}</span>
              </div>
            ) : null}
            {data.personalInfo?.linkedin ? (
              <div className="w-max flex items-center gap-2 rounded-2xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10 text-xs">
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
              <div className="w-max flex items-center gap-2 rounded-2xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10 text-xs">
                <Globe size={15} style={{ color: accentColor }} />
                <Link href={data.personalInfo.website} target="_blank">
                  {data.personalInfo.website}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-[1.25fr_0.85fr] gap-0 bg-[#f7efe7]">
        <main className="space-y-6 px-8 py-8">
          {data.professionalSummary && (
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Profile
                </h2>
              </div>
              <p className="text-sm leading-6 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-4 flex items-center gap-2">
                <Briefcase className="size-4" style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Experience
                </h2>
              </div>

              <div className="space-y-4">
                {data.experiences.map((exp, index) => (
                  <article
                    key={index}
                    className="rounded-[20px] border border-stone-200 bg-[#f7efe7] p-5 shadow-sm"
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
                            className="text-sm leading-6 text-slate-700"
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
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Projects
                </h2>
              </div>

              <div className="space-y-4">
                {data.projects.map((proj, index) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-[#f7efe7] p-5 ring-1 ring-stone-200/80"
                  >
                    <div className="flex flex-col items-start justify-between gap-1">
                      <h3 className="text-sm font-semibold text-slate-950">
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
                              className="text-sm leading-6 text-slate-700"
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

        <aside className="space-y-6 border-t border-stone-200 bg-[#efe3d6] px-8 py-8 border-l">
          {data.skills && data.skills.length > 0 && (
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Skills
                </h2>
              </div>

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
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Languages
                </h2>
              </div>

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
            <section className="rounded-3xl bg-[#fffdf9] p-6 ring-1 ring-stone-200/80">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap
                  className="size-4"
                  style={{ color: accentColor }}
                />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Education
                </h2>
              </div>

              <div className="space-y-4">
                {data.educations.map((edu, index) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-[#f7efe7] p-4"
                  >
                    <h3 className="text-sm font-semibold text-slate-950">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {formatDate(edu.graduationDate)}
                    </p>
                    {edu.gpa ? (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-sm">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: accentColor }}
                        />
                        GPA {edu.gpa}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-3xl border border-dashed border-stone-300 bg-[#fffdf9] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
              Design Focus
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <p>
                Visual storytelling with thoughtful layouts, product thinking,
                and polished UI systems.
              </p>
              <p>
                Built for brand-led portfolios and design-forward hiring
                conversations.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default DesignerTemplate;
