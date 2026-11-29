"use client";

import { Globe, Mail, MapPin, Phone } from "lucide-react";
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
  description?: string;
}

interface ProjectItem {
  name: string;
  type: string;
  description?: string;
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

export const ExcessiveTemplate = ({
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

  const resolveImageSrc = (img?: string | File | Blob): string | null => {
    if (!img) return null;
    if (typeof img === "string") return img;
    if (typeof window !== "undefined") {
      try {
        return URL.createObjectURL(img);
      } catch {
        return null;
      }
    }
    return null;
  };

  const imageSource = resolveImageSrc(data?.personalInfo?.image);
  const contactItems = [
    data.personalInfo?.email,
    data.personalInfo?.phone,
    data.personalInfo?.location,
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
      <div
        className="  py-8 px-10"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #111827 65%, #1f2937 100%)",
        }}
      >
        <div className="flex  gap-6 flex-row items-start justify-between">
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-300">
              Executive
            </div>
            <h1 className="  font-semibold tracking-tight text-white text-5xl">
              {data.personalInfo?.fullName || "Your Name"}
            </h1>
            <p
              className="mt-3 text-base font-semibold uppercase tracking-[0.28em]"
              style={{ color: accentColor }}
            >
              {data.personalInfo?.profession || "Executive Professional"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {contactItems.map((item, index) => (
                <span
                  key={index}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {data?.personalInfo?.image && data?.personalInfo?.image !== "" ? (
            data.isRemoved ? (
              <CldImage
                src={data?.personalInfo?.image}
                alt="Profile"
                width={96}
                height={96}
                removeBackground
                gravity="face"
                crop="auto"
                className="h-24 w-24 rounded-2xl border-2 object-cover shadow-lg"
                style={{ borderColor: accentColor }}
              />
            ) : (
              <CldImage
                src={data?.personalInfo?.image}
                alt="Profile"
                gravity="face"
                crop="auto"
                width={96}
                height={96}
                className="h-24 w-24 rounded-2xl border-2 object-cover shadow-lg"
                style={{ borderColor: accentColor }}
              />
            )
          ) : (
            <div
              className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 text-2xl font-semibold text-white"
              style={{ borderColor: accentColor, backgroundColor: "#1f2937" }}
            >
              {data.personalInfo?.fullName?.charAt(0) || "E"}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-0 bg-slate-50 grid-cols-[1.25fr_0.75fr]">
        <main className="space-y-6   py-8 px-10">
          {data.professionalSummary ? (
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
              <p className="text-base leading-7 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          ) : null}

          {data.experiences && data.experiences.length > 0 ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Experience
                </h2>
              </div>
              <div className="space-y-4">
                {data.experiences.map((exp, index) => (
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
          ) : null}

          {data.projects && data.projects.length > 0 ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Projects
                </h2>
              </div>
              <div className="space-y-4">
                {data.projects.map((proj, index) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-5">
                    <h3 className="text-base font-semibold text-slate-900">
                      {proj.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {proj.type}
                    </p>
                    {proj.description ? (
                      <p className="mt-3 text-xs leading-5 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </main>

        <aside className="space-y-6 border-t border-slate-200 bg-slate-100  py-8 px-10 border-l  ">
          {data.educations && data.educations.length > 0 ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                Education
              </h2>
              <div className="mt-4 space-y-4">
                {data.educations.map((edu, index) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {formatDate(edu.graduationDate)}
                    </p>
                    {edu.gpa ? (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[8px] font-semibold uppercase   text-slate-600 shadow-sm">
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
          ) : null}

          {data.skills && data.skills.length > 0 ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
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
          ) : null}

          {data.languages && data.languages.length > 0 ? (
            <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                Languages
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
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
          ) : null}

          <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
              Contact
            </h2>
            <div className="mt-4 space-y-2 text-xs leading-5 text-slate-700 flex flex-col items-start">
              {data.personalInfo?.email ? (
                <div className=" text-slate-600 flex items-center justify-center gap-1">
                  <Mail size={15} style={{ color: accentColor }} />
                  <Link href={`mailto:${data.personalInfo.email}`}>
                    {data.personalInfo.email.split("@")[0].length >= 15
                      ? data.personalInfo.email.split("@")[0].slice(0, 15)
                      : data.personalInfo.email.split("@")[0]}
                  </Link>
                </div>
              ) : null}
              {data.personalInfo?.phone ? (
                <div className=" text-slate-600 flex items-center justify-center gap-1">
                  <Phone size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.phone}</span>
                </div>
              ) : null}
              {data.personalInfo?.location ? (
                <div className=" text-slate-600 flex items-center justify-center gap-1">
                  <MapPin size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.location}</span>
                </div>
              ) : null}
              {data.personalInfo?.linkedin ? (
                <div className=" text-slate-600 flex items-center justify-center gap-1">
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
                <div className=" text-slate-600 flex items-center justify-center gap-1">
                  <Globe size={15} style={{ color: accentColor }} />
                  <Link href={data.personalInfo.website}>
                    {data.personalInfo.website.length > 21
                      ? data.personalInfo.website.slice(0, 21) + "..."
                      : data.personalInfo.website}
                  </Link>
                </div>
              ) : null}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default ExcessiveTemplate;
