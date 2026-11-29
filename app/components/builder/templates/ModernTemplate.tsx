import Link from "next/link";
import { CldImage } from "next-cloudinary";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

const ModernTemplate = ({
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

  const fallbackInitial = data.personalInfo?.fullName?.charAt(0) || "M";

  return (
    <div className="max-w-5xl mx-auto bg-white text-slate-900 shadow-[0_20px_70px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70 overflow-hidden">
      <div className="h-2" style={{ background: accentColor }} />

      <div className="grid lg:grid-cols-[1.35fr_0.9fr]">
        <div className="p-10 border-r border-slate-200/80">
          <header className="mb-8">
            <div className="inline-rounded-full border border-slate-200 flex items-center justify-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-xs font-medium tracking-[0.22em] uppercase text-slate-500 mb-5">
              Modern Resume
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: accentColor }}
              />
            </div>
            <div className="w-fit h-fit grid grid-cols-2 items-center justify-center gap-4">
              {data.personalInfo?.image && data.personalInfo.image !== "" ? (
                data.isRemoved ? (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="profile"
                    width={100}
                    height={100}
                    gravity="face"
                    removeBackground
                    crop="auto"
                    className="rounded-full object-cover"
                  />
                ) : (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="profile"
                    width={100}
                    gravity="face"
                    height={100}
                    crop="auto"
                    className="rounded-full object-cover"
                  />
                )
              ) : (
                <div
                  className="flex w-25 h-25  items-center justify-center rounded-full bg-slate-100 text-3xl font-semibold text-slate-600"
                  style={{ border: `1px solid ${accentColor}22` }}
                >
                  {fallbackInitial}
                </div>
              )}
              <div className="w-fit h-fit flex flex-col items-start justify-center gap-1">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
                  {data.personalInfo?.fullName || "Your Name"}
                </h1>

                <p
                  className="mt-1 text-lg font-medium"
                  style={{ color: accentColor }}
                >
                  {data?.personalInfo?.profession || "Profession"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {data.personalInfo?.email ? (
                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 flex items-center justify-center gap-1">
                  <Mail size={15} style={{ color: accentColor }} />
                  <Link href={`mailto:${data.personalInfo.email}`}>
                    {data.personalInfo.email.split("@")[0].length >= 15
                      ? data.personalInfo.email.split("@")[0].slice(0, 15)
                      : data.personalInfo.email.split("@")[0]}
                  </Link>
                </div>
              ) : null}
              {data.personalInfo?.phone ? (
                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 flex items-center justify-center gap-1">
                  <Phone size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.phone}</span>
                </div>
              ) : null}
              {data.personalInfo?.location ? (
                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 flex items-center justify-center gap-1">
                  <MapPin size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.location}</span>
                </div>
              ) : null}
              {data.personalInfo?.linkedin ? (
                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 flex items-center justify-center gap-1">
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
                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 flex items-center justify-center gap-1">
                  <Globe size={15} style={{ color: accentColor }} />
                  <Link href={data.personalInfo.website}>
                    {data.personalInfo.website.length > 21
                      ? data.personalInfo.website.slice(0, 21) + "..."
                      : data.personalInfo.website}
                  </Link>
                </div>
              ) : null}
            </div>
          </header>

          {data.professionalSummary && (
            <section className="mb-8 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/70">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.24em] mb-3"
                style={{ color: accentColor }}
              >
                Profile
              </h2>
              <p className="text-slate-700 leading-6 text-sm whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="space-y-5">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.24em]"
                style={{ color: accentColor }}
              >
                Experience
              </h2>

              <div className="space-y-5">
                {data.experiences.map((exp: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-950">
                          {exp.position}
                        </h3>
                        <p className="text-slate-600 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                        {formatDate(exp.startDate)} -{" "}
                        {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>

                    {exp.description && (
                      <div
                        className="text-slate-700 leading-7 whitespace-pre-line wrap-break-word break-all border-l-2 pl-4"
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
        </div>

        <aside className="p-6 bg-linear-to-b from-slate-50 to-white">
          <div className="space-y-4">
            {data.skills && data.skills.length > 0 && (
              <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 shadow-sm">
                <h2
                  className="text-xs font-semibold uppercase tracking-[0.24em] mb-4"
                  style={{ color: accentColor }}
                >
                  Skills
                </h2>

                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill: string, index: number) => (
                    <span
                      key={index}
                      className="rounded-full px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
                      style={{ backgroundColor: `${accentColor}12` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
            {data.languages && data.languages.length > 0 && (
              <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 shadow-sm">
                <h2
                  className="text-xs font-semibold uppercase tracking-[0.24em] mb-4"
                  style={{ color: accentColor }}
                >
                  Languages
                </h2>

                <div className="flex flex-wrap gap-2">
                  {data.languages.map((language: string, index: number) => (
                    <span
                      key={index}
                      className="rounded-full px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
                      style={{ backgroundColor: `${accentColor}12` }}
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {data.educations && data.educations.length > 0 && (
              <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 shadow-sm">
                <h2
                  className="text-xs font-semibold uppercase tracking-[0.24em] mb-4"
                  style={{ color: accentColor }}
                >
                  Education
                </h2>

                <div className="space-y-4">
                  {data.educations.map((edu: any, index: number) => (
                    <div
                      key={index}
                      className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0"
                    >
                      <h3 className="font-semibold text-slate-950">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <p className="text-slate-600">{edu.institution}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {formatDate(edu.graduateDate)}
                        {edu.gpa ? ` · GPA ${edu.gpa}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {data.projects && data.projects.length > 0 && (
              <section className="space-y-5 mt-8 ">
                <h2
                  className="text-xs font-semibold uppercase tracking-[0.24em] mb-4"
                  style={{ color: accentColor }}
                >
                  Projects
                </h2>

                <div className="space-y-4 ring-1 ring-slate-200/80 shadow-sm rounded-2xl">
                  {data.projects.map((proj: any, index: number) => (
                    <article key={index} className="rounded-xl bg-slate-50 p-4">
                      <h3 className="font-semibold text-slate-950">
                        {proj.name}
                      </h3>
                      <p
                        className="text-sm font-medium mt-1"
                        style={{ color: accentColor }}
                      >
                        {proj.type}
                      </p>
                      {proj.description && (
                        <p className="mt-2 text-xs leading-4 text-slate-700 whitespace-pre-line wrap-break-word break-all">
                          {proj.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ModernTemplate;
