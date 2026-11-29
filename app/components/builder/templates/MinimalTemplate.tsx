import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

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

  return (
    <div className="max-w-5xl mx-auto bg-white text-zinc-800">
      <div className="grid grid-cols-3">
        <div className="col-span-1  py-10">
          {/* Image */}
          {data.personalInfo?.image && data.personalInfo.image !== "" ? (
            <div className="mb-6">
              {data.isRemoved ? (
                <CldImage
                  src={data?.personalInfo?.image}
                  alt="Profile"
                  width={128}
                  height={128}
                  gravity="face"
                  removeBackground
                  crop="auto"
                  className="w-32 h-32 object-cover rounded-full mx-auto"
                  style={{ background: accentColor + "70" }}
                />
              ) : (
                <CldImage
                  src={data?.personalInfo?.image}
                  alt="Profile"
                  width={128}
                  gravity="face"
                  crop="auto"
                  height={128}
                  className="w-32 h-32 object-cover rounded-full mx-auto"
                  style={{ background: accentColor + "70" }}
                />
              )}
            </div>
          ) : null}
        </div>

        {/* Name + Title */}
        <div className="col-span-2 flex flex-col justify-center py-10 px-8">
          <h1 className="text-4xl font-bold text-zinc-700 tracking-widest">
            {data.personalInfo?.fullName || "Your Name"}
          </h1>
          <p className="uppercase text-zinc-600 font-medium text-sm tracking-widest">
            {data?.personalInfo?.profession || "Profession"}
          </p>
        </div>

        {/* Left Sidebar */}
        <aside className="col-span-1 border-r border-zinc-400 p-6 pt-0">
          {/* Contact */}
          <section className="mb-8">
            <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
              CONTACT
            </h2>
            <div className="space-y-2 text-sm">
              {data.personalInfo?.email ? (
                <div className="w-max flex items-center gap-2 rounded-2xl text-black px-3 py-2 text-xs">
                  <Mail size={15} style={{ color: accentColor }} />
                  <Link href={`mailto:${data.personalInfo.email}`}>
                    {data.personalInfo.email.split("@")[0]}
                  </Link>
                </div>
              ) : null}
              {data.personalInfo?.phone ? (
                <div className="w-max flex items-center gap-2 rounded-2xl text-black px-3 py-2 text-xs">
                  <Phone size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.phone}</span>
                </div>
              ) : null}
              {data.personalInfo?.location ? (
                <div className="w-max flex items-center gap-2 rounded-2xl text-black px-3 py-2 text-xs">
                  <MapPin size={15} style={{ color: accentColor }} />
                  <span>{data.personalInfo.location}</span>
                </div>
              ) : null}
              {data.personalInfo?.linkedin ? (
                <div className="w-max flex items-center gap-2 rounded-2xl text-black px-3 py-2 text-xs">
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
                <div className="w-max flex items-center gap-2 rounded-2xl text-black px-3 py-2 text-xs">
                  <Globe size={15} style={{ color: accentColor }} />
                  <Link href={data.personalInfo.website} target="_blank">
                    {data.personalInfo.website.length > 21
                      ? data.personalInfo.website.slice(0, 21) + "..."
                      : data.personalInfo.website}
                  </Link>
                </div>
              ) : null}
            </div>
          </section>

          {/* Education */}
          {data.educations && data.educations.length > 0 && (
            <section className="mb-8">
              <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                EDUCATION
              </h2>
              <div className="space-y-4 text-sm">
                {data.educations.map((edu: any, index: number) => (
                  <div key={index}>
                    <p className="font-semibold uppercase">{edu.degree}</p>
                    <p className="text-zinc-600">{edu.institution}</p>
                    <p className="text-xs text-zinc-500">
                      {formatDate(edu.graduationDate)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <section>
              <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                SKILLS
              </h2>
              <ul className="space-y-1 text-sm">
                {data.skills.map((skill: string, index: number) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </section>
          )}
          {data.languages && data.languages.length > 0 && (
            <section>
              <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                LANGUAGES
              </h2>
              <ul className="space-y-1 text-sm">
                {data.languages.map((language: string, index: number) => (
                  <li key={index}>{language}</li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        {/* Right Content */}
        <main className="col-span-2 p-8 pt-0">
          {/* Summary */}
          {data.professionalSummary && (
            <section className="mb-8">
              <h2
                className="text-sm font-semibold tracking-widest mb-3"
                style={{ color: accentColor }}
              >
                SUMMARY
              </h2>
              <p className="text-zinc-700 leading-relaxed whitespace-pre-line wrap-break-word break-all">
                {data.professionalSummary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experiences && data.experiences.length > 0 && (
            <section>
              <h2
                className="text-sm font-semibold tracking-widest mb-4"
                style={{ color: accentColor }}
              >
                EXPERIENCE
              </h2>
              <div className="space-y-6 mb-8">
                {data.experiences.map((exp: any, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-zinc-900">
                        {exp.position}
                      </h3>
                      <span className="text-xs text-zinc-500">
                        {formatDate(exp.startDate)} -{" "}
                        {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: accentColor }}>
                      {exp.company}
                    </p>
                    {exp.description && (
                      <ul className="list-disc list-inside text-sm text-zinc-700 leading-relaxed space-y-1">
                        {exp.description
                          .split("\n")
                          .map((line: string, i: number) => (
                            <li key={i}>{line}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <section>
              <h2
                className="text-sm uppercase tracking-widest font-semibold"
                style={{ color: accentColor }}
              >
                PROJECTS
              </h2>
              <div className="space-y-4">
                {data.projects.map((project: any, index: number) => (
                  <div key={index}>
                    <h3 className="text-md font-medium text-zinc-800 mt-3">
                      {project.name}
                    </h3>
                    <p className="text-sm mb-1" style={{ color: accentColor }}>
                      {project.type}
                    </p>
                    {project.description && (
                      <ul className="list-disc list-inside text-sm text-zinc-700 whitespace-pre-line wrap-break-word break-all  space-y-1">
                        {project.description
                          .split("\n")
                          .map((line: string, i: number) => (
                            <li key={i}>{line}</li>
                          ))}
                      </ul>
                    )}
                  </div>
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
