import { Plus, Sparkles, Trash, X } from "lucide-react";
import { useState } from "react";

export const Skills = ({
  skills,
  language,
  onChange,
}: {
  skills: any;
  language: string[];
  onChange: (key: string, data: any[]) => void;
}) => {
  const [skill, setSkill] = useState("");
  const [languages, setLanguages] = useState("");

  const handleAddProject = () => {
    if (skill.includes(",")) {
      const newSkills = skill.split(",").filter((s) => s.trim() !== "");
      onChange("skills", [...skills, ...newSkills]);
      setSkill("");
    } else {
      onChange("skills", [...skills, skill]);
      setSkill("");
    }
  };
  const handleAddLanguages = () => {
    if (languages.includes(",")) {
      const newLanguages = languages.split(",").filter((s) => s.trim() !== "");
      onChange("languages", [...language, ...newLanguages]);
      setLanguages("");
    } else {
      onChange("languages", [...language, languages]);
      setLanguages("");
    }
  };

  const removeSkill = (index: number) => {
    const update = skills.filter((_: any, ind: number) => ind !== index);
    onChange("skills", update);
  };
  const removeLanguage = (index: number) => {
    const update = language.filter((_: any, ind: number) => ind !== index);
    onChange("languages", update);
  };

  return (
    <div className="w-full h-fit ">
      <div className="w-full h-fit my-2 ring-1.5 p-4 rounded-lg ring-1 ring-neutral-500 hover:ring-indigo-500 transition-all duration-300 ease-in">
        <div className="w-full h-fit grid grid-cols-1 gap-1.5">
          <div className="flex flex-col items-start justify-center gap-1">
            <div className="w-fit h-fit">
              <label
                htmlFor="skill"
                className="text-black font-semibold  text-lg capitalize "
              >
                Skills
              </label>
              <p className="text-slate-400 font-normal text-base capitalize mb-2">
                Add your Skills.
              </p>
            </div>
            <input
              onChange={(e) => setSkill(e.target.value)}
              required
              type="text"
              placeholder="eg:react,css..etc"
              value={skill ?? ""}
              className="w-full text-black h-8 text-base  rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
            />{" "}
            <button
              onClick={handleAddProject}
              className="w-full h-fit px-4 py-2 rounded-lg my-2.5 text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm"
            >
              <Plus size={20} /> Add Skills
            </button>
          </div>
        </div>
        <div className="w-full h-fit my-1.5 flex flex-row flex-wrap items-center justify-start gap-2">
          {skills && skills.length > 0 ? (
            skills.map((skl: string, index: number) => (
              <div
                key={index}
                className="w-fit h-fit px-2 py-1.5 rounded-full bg-linear-to-tr from-indigo-100 to-indigo-200 text-indigo-500 flex flex-wrap items-center justify-between gap-2.5"
              >
                <span>{skl}</span>{" "}
                <button
                  onClick={() => removeSkill(index)}
                  className="w-fit h-fit rounded-full bg-white text-indigo-400 cursor-pointer px-1 py-0.5"
                >
                  <X size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="w-full h-fit p-5 ring-1 ring-neutral-600/60 rounded-lg flex flex-col items-center justify-center gap-2.5">
              <Sparkles size={50} className="text-slate-700 " />
              <p className="text-slate-700 font-medium text-xl text-center ">
                You do not have any Skill yet, Add your Skills.
              </p>
            </div>
          )}
        </div>
        <div className="flex flex-col items-start justify-center gap-1">
          <div className="w-fit h-fit">
            <label
              htmlFor="languages"
              className="text-black font-semibold  text-lg capitalize "
            >
              Languages
            </label>
            <p className="text-slate-400 font-normal text-base capitalize mb-2">
              Add your Languages.
            </p>
          </div>
          <input
            onChange={(e) => setLanguages(e.target.value)}
            required
            type="text"
            placeholder="eg:Arabic,French,English...etc"
            value={languages ?? ""}
            className="w-full text-black h-8 text-base  rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
          />{" "}
          <button
            onClick={handleAddLanguages}
            className="w-full h-fit px-4 py-2 rounded-lg my-2.5 text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm"
          >
            <Plus size={20} /> Add Language
          </button>
        </div>
        <div className="w-full h-fit my-1.5 flex flex-row flex-wrap items-center justify-start gap-2">
          {language && language.length > 0 ? (
            language.map((skl: string, index: number) => (
              <div
                key={index}
                className="w-fit h-fit px-2 py-1.5 rounded-full bg-linear-to-tr from-indigo-100 to-indigo-200 text-indigo-500 flex flex-wrap items-center justify-between gap-2.5"
              >
                <span>{skl}</span>{" "}
                <button
                  onClick={() => removeLanguage(index)}
                  className="w-fit h-fit rounded-full bg-white text-purple-900 cursor-pointer px-1 py-0.5"
                >
                  <X size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="w-full h-fit p-5 ring-1 ring-neutral-600/60 rounded-lg flex flex-col items-center justify-center gap-2.5">
              <Sparkles size={50} className="text-slate-700 " />
              <p className="text-slate-700 font-medium text-xl text-center ">
                You do not have any Languages yet, Add your Languages.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
