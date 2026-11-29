import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
const MinimalImageTemplate = ({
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
  const fallbackInitial = data.personalInfo?.fullName?.charAt(0) || "Y";

  return (
    <div className="max-w-5xl mx-auto bg-white t text-white/80adow-[0_24,0.08)] ring-1 ring-slate-200/70 overflow-hidden">
      <div className="grid  grid-cols-[0.95fr_1.35fr]">
        <aside className="p-8 bg-slate-950 text-white relative overflow-hidden">
          <div
            className="absolute inset-x-0 top-0 h-2"
            style={{ background: accentColor }}
          />
          <div className="relative z-10">
            <div className="flex flex-col items-center text-center gap-5">
              {data.personalInfo?.image ? (
                data.isRemoved ? (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    width={144}
                    gravity="face"
                    removeBackground
                    crop="auto"
                    height={144}
                    className="h-36 w-36 rounded-3xl object-cover ring-4 ring-white/10 shadow-2xl"
                  />
                ) : (
                  <CldImage
                    src={data.personalInfo.image}
                    alt="Profile"
                    width={144}
                    crop="auto"
                    gravity="face"
                    height={144}
                    className="h-36 w-36 rounded-3xl object-cover ring-4 ring-white/10 shadow-2xl"
                  />
                )
              ) : (
                <div
                  className="h-36 w-36 rounded-3xl flex items-center justify-center text-3xl font-semibold shadow-2xl"
                  style={{
                    backgroundColor: `${accentColor}22`,
                    color: accentColor,
                  }}
                >
                  {fallbackInitial}
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/60 mb-3">
                  Image Resume
                </p>
                <h1 className="text-3xl font-semibold tracking-tight">
                  {data.personalInfo?.fullName || "Your Name"}
                </h1>
                <p
                  className="mt-3 text-lg font-medium"
                  style={{ color: accentColor }}
                >
                  {data.personalInfo?.profession || "Profession"}
                </p>
              </div>
            </div>

            {contacts.length > 0 && (
              <div className="mt-8 space-y-3 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur-sm">
                <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
                  Contact
                </h2>

                <div className="flex flex-col gap-2">
                  {data.personalInfo?.email ? (
                    <div className="w-max flex items-center gap-2 rounded-2xl text-white/80 px-3 py-2 text-xs">
                      <Mail size={15} style={{ color: accentColor }} />
                      <Link href={`mailto:${data.personalInfo.email}`}>
                        {data.personalInfo.email.split("@")[0]}
                      </Link>
                    </div>
                  ) : null}
                  {data.personalInfo?.phone ? (
                    <div className="w-max flex items-center gap-2 rounded-2xl text-white/80 px-3 py-2 text-xs">
                      <Phone size={15} style={{ color: accentColor }} />
                      <span>{data.personalInfo.phone}</span>
                    </div>
                  ) : null}
                  {data.personalInfo?.location ? (
                    <div className="w-max flex items-center gap-2 rounded-2xl text-white/80 px-3 py-2 text-xs">
                      <MapPin size={15} style={{ color: accentColor }} />
                      <span>{data.personalInfo.location}</span>
                    </div>
                  ) : null}
                  {data.personalInfo?.linkedin ? (
                    <div className="w-max flex items-center gap-2 rounded-2xl text-white/80 px-3 py-2 text-xs">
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
                    <div className="w-max flex items-center gap-2 rounded-2xl text-white/80 px-3 py-2 text-xs">
                      <Globe size={15} style={{ color: accentColor }} />
                      <Link href={data.personalInfo.website} target="_blank">
                        {data.personalInfo.website.length > 21
                          ? data.personalInfo.website.slice(0, 21) + "..."
                          : data.personalInfo.website}
                      </Link>
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {data.skills && data.skills.length > 0 && (
              <section className="mt-8 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
                <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55 mb-4">
                  Core Skills
                </h2>

                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill: string, index: number) => (
                    <span
                      key={index}
                      className="rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-white/10"
                      style={{ backgroundColor: `${accentColor}22` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
            {data.languages && data.languages.length > 0 && (
              <section className="mt-8 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
                <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55 mb-4">
                  Languages
                </h2>

                <div className="flex flex-wrap gap-2">
                  {data.languages.map((language: string, index: number) => (
                    <span
                      key={index}
                      className="rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-white/10"
                      style={{ backgroundColor: `${accentColor}22` }}
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </aside>

        <main className="p-8 bg-white">
          {data.professionalSummary && (
            <section className="mb-8 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200/70">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.28em] mb-3"
                style={{ color: accentColor }}
              >
                Professional Summary
              </h2>
              <p className="text-slate-700 leading-6 text-sm w-fit max-w-md whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {data.experiences && data.experiences.length > 0 && (
            <section className="mb-8">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.28em] mb-4"
                style={{ color: accentColor }}
              >
                Professional Experience
              </h2>

              <div className="space-y-4">
                {data.experiences.map((exp: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap justify-between gap-3 mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-950">
                          {exp.position}
                        </h3>
                        <p className="text-slate-600 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <p className="text-sm text-slate-500 uppercase tracking-wide">
                        {formatDate(exp.startDate)} -{" "}
                        {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                      </p>
                    </div>

                    {exp.description && (
                      <div
                        className="text-slate-700 leading-6 text-sm whitespace-pre-line wrap-break-word break-all border-l-2 pl-4"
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
            <section className="mb-8">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.28em] mb-4"
                style={{ color: accentColor }}
              >
                Projects
              </h2>

              <div className="space-y-4">
                {data.projects.map((proj: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/70"
                  >
                    <h3 className="font-semibold text-slate-950">
                      {proj.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {proj.type}
                    </p>
                    {proj.description && (
                      <p className="mt-2 text-slate-700 leading-6 text-sm whitespace-pre-line wrap-break-word break-all">
                        {proj.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {data.educations && data.educations.length > 0 && (
            <section>
              <h2
                className="text-xs font-semibold uppercase tracking-[0.28em] mb-4"
                style={{ color: accentColor }}
              >
                Education
              </h2>

              <div className="space-y-4">
                {data.educations.map((edu: any, index: number) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 p-5"
                  >
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-950">
                          {edu.degree} {edu.field && `in ${edu.field}`}
                        </h3>
                        <p className="text-slate-600">{edu.institution}</p>
                        {edu.gpa && (
                          <p className="mt-1 text-sm text-slate-500">
                            GPA: {edu.gpa}
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 uppercase tracking-wide">
                        {formatDate(edu.graduationDate)}
                      </p>
                    </div>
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

export default MinimalImageTemplate;
