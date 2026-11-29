"use client";

import {
  Briefcase,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

const ModernSidebarTemplate = ({
  data,
  accentColor,
}: {
  data: any;
  accentColor: string;
}) => {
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

  const contacts = [
    data.personalInfo?.email,
    data.personalInfo?.phone,
    data.personalInfo?.location,
    data.personalInfo?.linkedin,
    data.personalInfo?.website,
  ];

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.4fr]">
        <aside
          className="px-8 py-8 sm:px-10"
          style={{
            background: "linear-gradient(180deg, #111827 0%, #1f2937 100%)",
          }}
        >
          <div className="flex items-center gap-3 text-white/80">
            <UserCircle2 className="size-5" style={{ color: accentColor }} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em]">
              Modern Sidebar
            </span>
          </div>
          <div className="mt-8">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {data.personalInfo?.fullName || "Your Name"}
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {data.personalInfo?.profession || "Professional"}
            </p>
          </div>
          <div className="mt-8 space-y-3 rounded-[20px] border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
            {data.personalInfo?.email ? (
              <div className="w-max flex items-center gap-2 text-slate-200 text-xs">
                <Mail size={15} style={{ color: accentColor }} />
                <Link href={`mailto:${data.personalInfo.email}`}>
                  {data.personalInfo.email.split("@")[0]}
                </Link>
              </div>
            ) : null}
            {data.personalInfo?.phone ? (
              <div className="w-max flex items-center gap-2 text-slate-200 text-xs">
                <Phone size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.phone}</span>
              </div>
            ) : null}
            {data.personalInfo?.location ? (
              <div className="w-max flex items-center gap-2 text-slate-200 text-xs">
                <MapPin size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.location}</span>
              </div>
            ) : null}
            {data.personalInfo?.linkedin ? (
              <div className="w-max flex items-center gap-2 text-slate-200 text-xs">
                <span style={{ color: accentColor }}>
                  <FaLinkedin size={15} />
                </span>
                <Link href={data.personalInfo.linkedin} target="_blank">
                  {data.personalInfo.linkedin
                    .split("/")
                    .at(-2)
                    ?.split("-")
                    .join("").length >= 18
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
              <div className="w-max flex items-center gap-2 text-xs text-slate-200 ">
                <Globe size={15} style={{ color: accentColor }} />
                <Link href={data.personalInfo.website} target="_blank">
                  {data.personalInfo.website.length > 21
                    ? data.personalInfo.website.slice(0, 21) + "..."
                    : data.personalInfo.website}
                </Link>
              </div>
            ) : null}
          </div>
          {data.skills && data.skills.length > 0 && (
            <section className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">
                Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
          {data.languages && data.languages.length > 0 && (
            <section className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">
                Languages
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.languages.map((language: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-100"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </section>
          )}
          {data.educations && data.educations.length > 0 && (
            <section className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">
                Education
              </h2>
              <div className="mt-4 space-y-4">
                {data.educations.map((edu: any, index: number) => (
                  <div key={index}>
                    <h3 className="font-semibold text-white">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                      {formatDate(edu.graduationDate)}
                    </p>
                    {edu.gpa ? (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-700 shadow-sm">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: accentColor }}
                        />
                        GPA {edu.gpa}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        <main className="space-y-4 bg-slate-50 px-8 py-8 ">
          {data.professionalSummary && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Profile
                </h2>
              </div>
              <p className="leading-5 text-sm text-slate-700 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Briefcase className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Experience
                </h2>
              </div>

              <div className="space-y-4">
                {data.experiences.map((exp: any, index: number) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-5">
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
                    {exp.description ? (
                      <p className="mt-4 border-l-2 pl-4 text-xs leading-5 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {exp.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          )}

          {data.projects && data.projects.length > 0 && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Projects
                </h2>
              </div>

              <div className="space-y-4">
                {data.projects.map((proj: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-slate-50 p-5"
                  >
                    <h3 className="text-base font-semibold text-slate-900">
                      {proj.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {proj.type}
                    </p>
                    {proj.description && (
                      <p className="mt-3 text-xs leading-5 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default ModernSidebarTemplate;
