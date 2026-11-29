"use client";

import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderIcon,
  GraduationCap,
  Loader2,
  Sparkles,
  User,
} from "lucide-react";
import { useState, useTransition } from "react";
import { PersonalInfo } from "./sections/PersonalInfo";
import { ResumePreview } from "./ResumePreview";
import { Summary } from "./sections/Summary";
import { ResumeOpt } from "./ResumeOpt";
import { Experience } from "./sections/Experience";
import { Education } from "./sections/Edutcation";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skill";
import dummyProfile from "@/public/dummy_profile.png";
import { SmallDisplayer } from "./SmallDisplayer";
import { ResumeSpreview } from "./ResumeSpreview";
import {
  education,
  educationsType,
  experience,
  experiencesType,
  Personalinfo,
  project,
  projectsType,
  TResume,
} from "@/lib/zod";
import { handleUpdateResume } from "@/actions/serverAction";
import { Resume } from "@/app/generated/prisma/browser";
import toast from "react-hot-toast";

export const ResumeBuilder = ({
  resume,
  resumeId,
}: {
  resume: TResume & Pick<Resume, "id">;
  resumeId: string;
}) => {
  const [resumeData, setResumeData] = useState<TResume>(
    resume || {
      id: parseInt(resumeId),
      userId: "",
      personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        location: "",
        profession: "",
      },
      title: "",
      isPublic: false,
      professionalSummary: "",
      skills: [],
      languages: [],
      experiences: [],
      educations: [],
      template: "minimal-image",
      accentColor: "#14B8A6",
      projects: [],
      isRemoved: false,
    },
  );
  const [isPending, startTransition] = useTransition();
  const [switchSt, setSwitchSt] = useState("edit");

  console.log(resume);

  const [activeIndex, setActiveIndex] = useState(0);
  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    {
      id: "summary",
      name: "Summary",
      icon: FileText,
    },
    {
      id: "experience",
      name: "Experience",
      icon: Briefcase,
    },
    {
      id: "education",
      name: "Education",
      icon: GraduationCap,
    },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
  ];
  const activeSection = sections[activeIndex];
  console.log(activeIndex);
  const isPvalidated = Personalinfo.safeParse(resumeData.personalInfo).success;
  const isExpValidated = resumeData.experiences?.every(
    (ele) => experience.safeParse(ele).success === true,
  );
  const isEdcValidated = resumeData.educations?.every(
    (ele) => education.safeParse(ele).success === true,
  );
  const isPrjValidated = resumeData.projects?.every(
    (ele) => project.safeParse(ele).success === true,
  );
  console.log(isPvalidated);
  console.log(isExpValidated);
  console.log(resumeData);

  function handleNext() {
    if (activeIndex === sections.length - 1) return;
    if (activeIndex === 0) {
      if (!isPvalidated) return;
      setActiveIndex(activeIndex + 1);
    }
    if (activeIndex === 1) {
      if (
        !resumeData.professionalSummary ||
        !(resumeData.professionalSummary.length > 10)
      )
        return;
      setActiveIndex(activeIndex + 1);
    }
    if (activeIndex === 2) {
      if (!isExpValidated) return;
      setActiveIndex(activeIndex + 1);
    }
    if (activeIndex === 3) {
      if (!isEdcValidated) return;
      setActiveIndex(activeIndex + 1);
    }
    if (activeIndex === 4) {
      if (!isPrjValidated) return;
      setActiveIndex(activeIndex + 1);
    } else {
      setActiveIndex(activeIndex + 1);
    }
  }

  function handleUpdate() {
    startTransition(async () => {
      const res = await handleUpdateResume(resumeData);
      if (!res.success) {
        console.error(res.error);
        window.alert(res.error);
        return;
      }
      toast.success("Resume Saved!", {
        icon: "🔥",
      });
    });
  }

  return (
    <div className="w-full h-fit max-w-6xl mx-auto flex flex-col lg:grid lg:grid-cols-[40%_60%] gap-5 px-2.5">
      <div className="hidden lg:block w-full h-fit bg-white drop-shadow-lg drop-shadow-gray-600/20 p-4 relative rounded-lg">
        <div className="w-full h-0.5 z-1 bg-gray-400 rounded-md absolute left-0 top-0">
          <div
            className="bg-indigo-400 shadow-xs z-3 shadow-indigo-400/40 absolute left-0 top-0 h-full transition-all duration-300 ease-in-out rounded-md"
            style={{
              width: `${(activeIndex * 100) / (sections.length - 1)}%`,
            }}
          />
        </div>
        <div className="w-full h-fit flex items-center justify-between gap-2">
          <ResumeOpt
            changeTemplate={(template: string) =>
              setResumeData((pre) => ({
                ...pre,
                template: template,
              }))
            }
            changeColor={(color: string) =>
              setResumeData((pre) => ({
                ...pre,
                accentColor: color,
              }))
            }
          />
          <div className="w-fit h-fit flex-row flex flex-nowrap items-center justify-between gap-4">
            <button
              onClick={() => activeIndex > 0 && setActiveIndex(activeIndex - 1)}
              className={`${activeIndex === 0 ? "hidden" : "flex"} text-slate-600  font-normal text-base  items-center justify-center gap-1 cursor-pointer`}
            >
              <ChevronLeft size={20} /> Prev
            </button>
            <button
              onClick={() => activeIndex < sections.length - 1 && handleNext()}
              className={`${activeIndex === sections.length - 1 ? "hidden" : "flex"} text-slate-600 font-normal text-base  items-center justify-center gap-1 cursor-pointer`}
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="w-full h-px bg-[#D3D5D7] backdrop-blur-lg my-1.5 " />
        {activeSection.id === "personal" && (
          <PersonalInfo
            accentColor={resumeData.accentColor}
            onChangeAction={(key: string, value: string) =>
              setResumeData((pre) => ({
                ...pre,
                personalInfo: {
                  ...pre.personalInfo,
                  [key]: value,
                },
              }))
            }
            changeRemovedAction={() =>
              setResumeData((pre) => ({ ...pre, isRemoved: !pre.isRemoved }))
            }
            isRemoved={resumeData.isRemoved}
            personalInfo={resumeData.personalInfo}
          />
        )}
        {activeSection.id === "summary" && (
          <Summary
            onChange={(key: string, value: string) =>
              setResumeData((pre) => ({
                ...pre,
                [key]: value,
              }))
            }
            summary={resumeData.professionalSummary || ""}
          />
        )}
        {activeSection.id === "experience" && (
          <Experience
            experiences={resumeData.experiences}
            onChange={(data: any) =>
              setResumeData((pre) => ({ ...pre, experiences: data }))
            }
          />
        )}
        {activeSection.id === "education" && (
          <Education
            education={resumeData.educations}
            onChange={(data: any) =>
              setResumeData((pre) => ({ ...pre, educations: data }))
            }
          />
        )}
        {activeSection.id === "projects" && (
          <Projects
            projects={resumeData.projects}
            onChange={(data: any) =>
              setResumeData((pre) => ({ ...pre, projects: data }))
            }
          />
        )}
        {activeSection.id === "skills" && (
          <Skills
            skills={resumeData.skills}
            language={resumeData.languages}
            onChange={(key: string, data: any) =>
              setResumeData((pre) => ({ ...pre, [key]: data }))
            }
          />
        )}
        <button
          onClick={handleUpdate}
          className="w-fit h-fit flex items-center justify-center gap-2 rounded-lg text-lg font-normal text-green-600 bg-linear-to-bl from-green-100 to-green-200 px-4  py-1.5 cursor-pointer my-2.5 hover:scale-102 transition-all duration-300 ease-in-out"
        >
          {isPending && <Loader2 size={22} className="animate-spin" />}
          Save Changes
        </button>
      </div>
      <SmallDisplayer
        switchSt={switchSt}
        setSwitchStAction={(val) => setSwitchSt(val)}
      />
      <div className="w-full h-full lg:block hidden">
        <ResumePreview data={resumeData} />
      </div>
      {switchSt === "edit" ? (
        <div className=" lg:hidden  w-full h-fit bg-white drop-shadow-lg drop-shadow-gray-600/20 p-4 relative rounded-lg">
          <div className="w-full h-0.5 z-1 bg-gray-400 rounded-md absolute left-0 top-0">
            <div
              className="bg-indigo-400 shadow-xs z-3 shadow-indigo-400/40 absolute left-0 top-0 h-full transition-all duration-300 ease-in-out rounded-md"
              style={{
                width: `${(activeIndex * 100) / (sections.length - 1)}%`,
              }}
            />
          </div>
          <div className="w-full h-fit flex flex-col sm:flex-row items-center justify-center gap-2">
            <ResumeOpt
              changeTemplate={(template: string) =>
                setResumeData((pre) => ({
                  ...pre,
                  template: template,
                }))
              }
              changeColor={(color: string) =>
                setResumeData((pre) => ({
                  ...pre,
                  accentColor: color,
                }))
              }
            />
            <div className="w-fit h-fit flex-row flex flex-nowrap items-center justify-between gap-4">
              <button
                onClick={() =>
                  activeIndex > 0 && setActiveIndex(activeIndex - 1)
                }
                className={`${activeIndex === 0 ? "hidden" : "flex"} text-slate-600  font-normal text-base  items-center justify-center gap-1 cursor-pointer`}
              >
                <ChevronLeft size={20} /> Prev
              </button>
              <button
                onClick={() =>
                  activeIndex < sections.length - 1 && handleNext()
                }
                className={`${activeIndex === sections.length - 1 ? "hidden" : "flex"} text-slate-600 font-normal text-base  items-center justify-center gap-1 cursor-pointer`}
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="w-full h-px bg-[#D3D5D7] backdrop-blur-lg my-1.5 " />
          {activeSection.id === "personal" && (
            <PersonalInfo
              accentColor={resumeData.accentColor}
              onChangeAction={(key: string, value: string) =>
                setResumeData((pre) => ({
                  ...pre,
                  personalInfo: {
                    ...pre.personalInfo,
                    [key]: value,
                  },
                }))
              }
              changeRemovedAction={() =>
                setResumeData((pre) => ({ ...pre, isRemoved: !pre.isRemoved }))
              }
              isRemoved={resumeData.isRemoved}
              personalInfo={resumeData.personalInfo}
            />
          )}
          {activeSection.id === "summary" && (
            <Summary
              onChange={(key: string, value: string) =>
                setResumeData((pre) => ({
                  ...pre,
                  [key]: value,
                }))
              }
              summary={resumeData.professionalSummary}
            />
          )}
          {activeSection.id === "experience" && (
            <Experience
              experiences={resumeData.experiences}
              onChange={(data: any) =>
                setResumeData((pre) => ({ ...pre, experiences: data }))
              }
            />
          )}
          {activeSection.id === "education" && (
            <Education
              education={resumeData.educations}
              onChange={(data: any) =>
                setResumeData((pre) => ({ ...pre, educations: data }))
              }
            />
          )}
          {activeSection.id === "projects" && (
            <Projects
              projects={resumeData.projects}
              onChange={(data: any) =>
                setResumeData((pre) => ({ ...pre, projects: data }))
              }
            />
          )}
          {activeSection.id === "skills" && (
            <Skills
              skills={resumeData.skills}
              language={resumeData.languages}
              onChange={(key: string, data: any[]) =>
                setResumeData((pre) => ({ ...pre, [key]: data }))
              }
            />
          )}
          <button
            onClick={handleUpdate}
            className="w-fit h-fit flex items-center justify-center gap-2 rounded-lg text-lg font-normal text-green-600 bg-linear-to-bl from-green-100 to-green-200 px-4  py-1.5 cursor-pointer my-2.5 hover:scale-102 transition-all duration-300 ease-in-out"
          >
            {isPending && (
              <Loader2 size={24} className="animate-spin text-white" />
            )}
            Save Changes
          </button>
        </div>
      ) : (
        <div className="w-full h-full relative bg-white lg:hidden min-h-screen sm:min-h-[180vh]">
          <ResumeSpreview data={resumeData} />
        </div>
      )}
    </div>
  );
};
