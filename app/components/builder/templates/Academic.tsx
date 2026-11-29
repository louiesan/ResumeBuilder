"use client";

import {
  Briefcase,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Phone,
  Sparkles,
} from "lucide-react";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

const AcademicTemplate = ({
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
    data.personalInfo?.portfolio,
  ].filter(Boolean);
  const fallbackInitial = data.personalInfo?.fullName?.charAt(0) || "A";

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-stone-200 bg-[#fcfaf7] shadow-[0_24px_80px_rgba(48,46,33,0.12)]">
      <div
        className="border-b border-stone-300   py-8 px-10"
        style={{
          background: "linear-gradient(135deg, #f7f1e8 0%, #fdfcf8 100%)",
        }}
      >
        <div className="grid grid-cols-2 gap-6 ">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-600">
              <Palette className="size-3.5" /> Academic CV
            </div>
            <div className="flex h-fit w-fit items-center justify-center gap-1.5">
              {data.personalInfo?.image ? (
                data.isRemoved ? (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    gravity="face"
                    crop="auto"
                    width={80}
                    height={80}
                    removeBackground
                    className="h-20 w-20 rounded-full object-cover"
                  />
                ) : (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    gravity="face"
                    width={80}
                    height={80}
                    crop="auto"
                    className="h-20 w-20 rounded-full object-cover"
                  />
                )
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-stone-200 text-xl font-semibold text-stone-700">
                  {fallbackInitial}
                </div>
              )}
              <h1 className="text-4xl font-semibold tracking-tight text-stone-900  ">
                {data.personalInfo?.fullName || "Your Name"}
              </h1>
            </div>
            <p className="mt-3 max-w-2xl text-lg leading-7 text-stone-700">
              {data.personalInfo?.profession ||
                "Researcher · Educator · Scholar"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.personalInfo?.email ? (
              <div className="flex items-center justify-center gap-1  text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 w-fit h-fit text-stone-600">
                <Mail size={15} style={{ color: accentColor }} />
                <Link href={`mailto:${data.personalInfo.email}`}>
                  {data.personalInfo.email.split("@")[0].length >= 15
                    ? data.personalInfo.email.split("@")[0].slice(0, 15)
                    : data.personalInfo.email.split("@")[0]}
                </Link>
              </div>
            ) : null}
            {data.personalInfo?.phone ? (
              <div className="flex items-center justify-center gap-1  text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 w-fit h-fit text-stone-600">
                <Phone size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.phone}</span>
              </div>
            ) : null}
            {data.personalInfo?.location ? (
              <div className="flex items-center justify-center gap-1  text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 w-fit h-fit text-stone-600">
                <MapPin size={15} style={{ color: accentColor }} />
                <span>{data.personalInfo.location}</span>
              </div>
            ) : null}
            {data.personalInfo?.linkedin ? (
              <div className="flex items-center justify-center gap-1  text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 w-fit h-fit text-stone-600">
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
              <div className="flex items-center justify-center gap-1  text-xs rounded-full border border-stone-300 bg-white px-3 py-1.5 w-fit h-fit text-stone-600">
                <Globe size={15} style={{ color: accentColor }} />
                <Link href={data.personalInfo.website} target="_blank">
                  {data.personalInfo.website}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-0 bg-[#f7f3eb] grid-cols-[1.2fr_0.8fr]">
        <main className="space-y-6   py-8 px-10">
          {data.professionalSummary && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: accentColor }}
                />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Profile
                </h2>
              </div>
              <p className="text-sm leading-6 text-stone-700 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Briefcase className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Experience
                </h2>
              </div>

              <div className="space-y-4">
                {data.experiences.map((exp: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-[#f8f5ee] p-5"
                  >
                    <div className="    gap-2 grid grid-cols-2 items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-stone-900">
                          {exp.position}
                        </h3>
                        <p className="mt-1 font-medium text-stone-700">
                          {exp.company}
                        </p>
                      </div>
                      <p className="text-xs w-full h-full gap-1.5 font-semibold uppercase tracking-[0.24em] text-stone-500 flex flex-col items-center justify-center">
                        <span>{formatDate(exp.startDate)} </span>{" "}
                        <span>
                          {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                        </span>
                      </p>
                    </div>

                    {exp.description && (
                      <div
                        className="mt-4 border-l-2 pl-4 text-sm leading-7 text-stone-700 whitespace-pre-line wrap-break-word break-all"
                        style={{ borderColor: accentColor }}
                      >
                        {exp.description}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {data.projects && data.projects.length > 0 && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Research & Projects
                </h2>
              </div>

              <div className="space-y-4">
                {data.projects.map((proj: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-[#f8f5ee] p-5"
                  >
                    <div className="  gap-1 grid grid-cols-2 items-start justify-between">
                      <h3 className="text-base font-semibold text-stone-900">
                        {proj.name}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                        {proj.type}
                      </span>
                    </div>
                    {proj.description && (
                      <p className="mt-3 text-sm leading-7 text-stone-700 whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="space-y-6  border-stone-200 bg-[#efe8db]   py-8 px-10 border-l border-t-0">
          {data.educations && data.educations.length > 0 && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap
                  className="size-4"
                  style={{ color: accentColor }}
                />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Education
                </h2>
              </div>

              <div className="space-y-4">
                {data.educations.map((edu: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-[20px] bg-[#f8f5ee] p-4 "
                  >
                    <p className=" text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                      {edu.field}
                    </p>
                    <h3 className="font-semibold text-stone-900">
                      {edu.degree}
                    </h3>
                    <p className=" text-sm text-stone-700">{edu.institution}</p>
                    <p className="mt-1 text-sm text-stone-700">
                      GPA: {edu.gpa}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                      {formatDate(edu.graduation_date)}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Skills
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-stone-300 bg-[#f8f5ee] px-3 py-1.5 text-sm font-medium text-stone-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
          {data.languages && data.languages.length > 0 && (
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="size-4" style={{ color: accentColor }} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                  Languages
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {data.languages.map((language: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-stone-300 bg-[#f8f5ee] px-3 py-1.5 text-sm font-medium text-stone-700"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-3xl border border-dashed border-stone-300 bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-500">
              Notes
            </p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-stone-700">
              <p>
                Structured for academic roles, research positions, and scholarly
                portfolios.
              </p>
              <p>Balanced with a formal tone and clear section hierarchy.</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default AcademicTemplate;
