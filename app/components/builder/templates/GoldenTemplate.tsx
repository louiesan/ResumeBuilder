import {
  BriefcaseBusiness,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

const GoldenTemplate = ({
  data,
  accentColor = "#b8860b",
}: {
  data: any;
  accentColor?: string;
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

  const fallbackInitial = data.personalInfo?.fullName?.charAt(0) || "G";

  return (
    <div className="mx-auto w-full overflow-hidden rounded-4xl border border-amber-200/70 bg-[#fffdf6] shadow-[0_25px_90px_rgba(120,82,12,0.16)]">
      <div
        className="relative overflow-hidden px-8 py-10 text-white"
        style={{
          background: `linear-gradient(135deg, #111827 0%, #1f2937 50%, #312e81 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(circle at top left, ${accentColor}55 0%, transparent 42%)`,
          }}
        />
        <div className="relative z-10 flex items-end justify-between gap-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-amber-200">
              <Sparkles size={14} /> Premium Executive
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              {data.personalInfo?.fullName || "Your Name"}
            </h1>
            <p
              className="mt-3 text-sm font-semibold uppercase tracking-[0.34em]"
              style={{ color: accentColor }}
            >
              {data.personalInfo?.profession || "Leadership Professional"}
            </p>
            {data.professionalSummary ? (
              <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-300 whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
              <p className="font-semibold text-white">Signature profile</p>
              <p className="mt-1 text-xs text-slate-300">
                Refined, premium, and modern
              </p>
            </div>
            {data.personalInfo?.image ? (
              data.isRemoved ? (
                <CldImage
                  src={data?.personalInfo?.image}
                  alt="Profile"
                  width={96}
                  height={96}
                  crop="auto"
                  gravity="face"
                  removeBackground
                  className="h-24 w-24 rounded-2xl border-2 object-cover shadow-lg"
                  style={{ borderColor: accentColor }}
                />
              ) : (
                <CldImage
                  src={data?.personalInfo?.image}
                  alt="Profile"
                  width={96}
                  crop="auto"
                  gravity="face"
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
                {fallbackInitial}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1.15fr_0.85fr] gap-0">
        <main className="space-y-6 bg-white px-8 py-8">
          {data.experiences && data.experiences.length > 0 ? (
            <section className="rounded-3xl border border-amber-100 bg-[#fffaf0] p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <BriefcaseBusiness size={16} style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Experience
                </h2>
              </div>
              <div className="space-y-6">
                {data.experiences.map((exp: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-amber-100 bg-white p-5"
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
                    {exp.description ? (
                      <p className="mt-4   text-sm leading-6 text-slate-700 whitespace-pre-line wrap-break-word break-all">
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
                <Sparkles size={16} style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Projects
                </h2>
              </div>
              <div className="space-y-3">
                {data.projects.map((proj: any, index: number) => (
                  <article key={index} className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {proj.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {proj.type}
                    </p>
                    {proj.description ? (
                      <p className="mt-2 text-sm leading-6 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </main>

        <aside className="space-y-6 border-t border-amber-100 bg-[#fffaf0] border-l px-8 py-8">
          <section className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
              Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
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
                    {data.personalInfo.website.length >= 10
                      ? data.personalInfo.website.slice(0, 10) + "..."
                      : data.personalInfo.website}
                  </Link>
                </div>
              ) : null}
            </div>
          </section>

          {data.skills && data.skills.length > 0 ? (
            <section className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm">
              <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-amber-100 px-3 py-1.5 text-sm font-medium text-slate-700"
                    style={{ backgroundColor: `${accentColor}18` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          ) : null}
          {data.languages && data.languages.length > 0 ? (
            <section className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm">
              <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                Languages
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.languages.map((language: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-amber-100 px-3 py-1.5 text-sm font-medium text-slate-700"
                    style={{ backgroundColor: `${accentColor}18` }}
                  >
                    {language}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {data.educations && data.educations.length > 0 ? (
            <section className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap size={16} style={{ color: accentColor }} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Education
                </h2>
              </div>
              <div className="space-y-4">
                {data.educations.map((edu: any, index: number) => (
                  <div key={index}>
                    <h3 className="text-sm font-semibold text-slate-900">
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
                          backgroundColor: `${accentColor}14`,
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

export default GoldenTemplate;
