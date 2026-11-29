import { Globe, Globe2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

const MarketingTemplate = ({
  data,
  accentColor,
}: {
  data: any;
  accentColor: string;
}) => {
  const formatDate = (dateStr: any) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  const contacts = [
    data.personalInfo?.email,
    data.personalInfo?.phone,
    data.personalInfo?.location,
    data.personalInfo?.linkedin,
    data.personalInfo?.website,
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-800 shadow-sm">
      <div className="border-b border-slate-200 bg-slate-950  py-8 text-white px-10">
        <div className="flex gap-4 flex-row items-end justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              {data.personalInfo?.fullName || "Your Name"}
            </h1>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-300">
              {data.personalInfo?.profession || "Profession"}
            </p>
          </div>
          <div
            className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold"
            style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
          >
            Marketing-focused professional
          </div>
        </div>
      </div>

      <div className="grid gap-8   py-8 px-10 grid-cols-[1.2fr_0.8fr]">
        <main className="space-y-6">
          {data.professionalSummary ? (
            <section className="rounded-2xl bg-slate-50 p-5">
              <h2
                className="mb-3 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Profile
              </h2>
              <p className="leading-7 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          ) : null}

          {data.experiences && data.experiences.length > 0 ? (
            <section>
              <h2
                className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Experience
              </h2>
              <div className="space-y-4">
                {data.experiences.map((exp: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                          {exp.position}
                        </h3>
                        <p className="text-sm font-medium text-slate-600">
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                        {formatDate(exp.startDate)} -{" "}
                        {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description ? (
                      <p className="mt-3   text-sm leading-7 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {exp.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {data.projects && data.projects.length > 0 ? (
            <section>
              <h2
                className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Projects
              </h2>
              <div className="space-y-3">
                {data.projects.map((proj: any, index: number) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold text-slate-900">
                      {proj.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {proj.type}
                    </p>
                    {proj.description ? (
                      <p className="mt-2 text-sm leading-7 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </main>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
              style={{ color: accentColor }}
            >
              Contact
            </h2>
            <div className="space-y-3 text-sm text-slate-700">
              {data.personalInfo?.email ? (
                <div className="flex items-center gap-2">
                  <Mail size={15} style={{ color: accentColor }} />
                  <Link href={`mailto:${data.personalInfo.email}`}>
                    {data.personalInfo.email.split("@")[0].length >= 15
                      ? data.personalInfo.email.split("@")[0].slice(0, 15)
                      : data.personalInfo.email.split("@")[0]}
                  </Link>
                </div>
              ) : null}
              {data.personalInfo?.phone ? (
                <div className="flex items-center gap-2">
                  <Phone size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.phone}</span>
                </div>
              ) : null}
              {data.personalInfo?.location ? (
                <div className="flex items-center gap-2">
                  <MapPin size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.location}</span>
                </div>
              ) : null}
              {data.personalInfo?.linkedin ? (
                <div className="flex items-center gap-2">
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
                <div className="flex items-center gap-2">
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

          {data.skills && data.skills.length > 0 ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2
                className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700"
                    style={{ backgroundColor: `${accentColor}12` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          ) : null}
          {data.languages && data.languages.length > 0 ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2
                className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.languages.map((language: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700"
                    style={{ backgroundColor: `${accentColor}12` }}
                  >
                    {language}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {data.educations && data.educations.length > 0 ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2
                className="mb-4 text-xs font-semibold uppercase tracking-[0.28em]"
                style={{ color: accentColor }}
              >
                Education
              </h2>
              <div className="space-y-4">
                {data.educations.map((edu: any, index: number) => (
                  <div key={index}>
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
                      <div
                        className="mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] shadow-sm"
                        style={{
                          borderColor: `${accentColor}30`,
                          backgroundColor: `${accentColor}12`,
                          color: accentColor,
                        }}
                      >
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
          ) : null}
        </aside>
      </div>
    </div>
  );
};

export default MarketingTemplate;
