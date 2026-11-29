import { educationsType } from "@/lib/zod";
import { GraduationCap, Plus, Sparkles, Trash } from "lucide-react";
import React from "react";
// institution: "Texas Institute of Technology",
// degree: "B.E.",
// field: "Information Technology",
// graduation_date: "2016-05",
// gpa: "3.9",
export const Education = ({
  education,
  onChange,
}: {
  education: educationsType[];
  onChange: (data: educationsType[]) => void;
}) => {
  const handleAddEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduationDate: "",
      gpa: "",
    };
    onChange([newEducation, ...education]);
  };

  const updateExperience = (index: number, key: string, value: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [key]: value };
    onChange(updated);
  };

  const removeEducation = (index: number) => {
    const update = education.filter((_, ind) => ind !== index);
    onChange(update);
  };
  return (
    <div className="w-full h-fit ">
      <div className="w-full h-fit flex items-center justify-between gap-2 my-5">
        <div className="w-fit h-fit">
          <h2 className="text-black font-semibold  text-lg capitalize ">
            Educations
          </h2>
          <p className="text-slate-400 font-normal text-base capitalize mb-2">
            Add your educations.
          </p>
        </div>
        <button
          onClick={handleAddEducation}
          className="w-fit h-fit px-4 py-2 rounded-lg text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm"
        >
          <Plus size={20} /> Add Education
        </button>
      </div>
      <div className="w-full h-fit my-1.5">
        {education && education.length > 0 ? (
          education.map((edc, index: number) => (
            <div
              key={index}
              className="w-full h-fit my-2 ring-1.5 p-4 rounded-lg ring-1 ring-neutral-500 hover:ring-indigo-500 transition-all duration-300 ease-in"
            >
              <div className="w-full h-fit flex items-center justify-between">
                <h2 className="text-black font-semibold text-lg">
                  Education #{index + 1}
                </h2>
                <button
                  onClick={() => removeEducation(index)}
                  className="text-lg cursor-pointer"
                >
                  <Trash size={20} color="red" />
                </button>
              </div>
              <div className="w-full h-fit grid grid-cols-2 gap-1.5">
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="institution"
                  >
                    Institution
                  </label>
                  <input
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="institution"
                    value={edc.institution ?? ""}
                    name="institution"
                    id="institution"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="degree"
                  >
                    Degree
                  </label>
                  <input
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="BE"
                    value={edc.degree ?? ""}
                    name="degree"
                    id="degree"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="field"
                  >
                    Field
                  </label>
                  <input
                    required
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    type="text"
                    value={edc.field ?? ""}
                    name="field"
                    id="field"
                    placeholder="Compter Science"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="graduationDate"
                  >
                    Graduation Date
                  </label>
                  <input
                    required
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    type="date"
                    placeholder="graduation_date"
                    value={edc.graduationDate ?? ""}
                    name="graduationDate"
                    id="graduationDate"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
              </div>
              <div className="w-full h-fit ">
                <label
                  className="text-slate-800 font-normal text-base"
                  htmlFor="gpa"
                >
                  GPA
                </label>
                <input
                  required
                  onChange={(e) =>
                    updateExperience(index, e.target.name, e.target.value)
                  }
                  type="text"
                  placeholder="gpa"
                  value={edc.gpa ?? ""}
                  name="gpa"
                  id="gpa"
                  className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                />{" "}
              </div>
            </div>
          ))
        ) : (
          <div className="w-full h-fit p-5 ring-1 ring-neutral-600/60 rounded-lg flex flex-col items-center justify-center gap-2.5">
            <GraduationCap size={50} className="text-slate-700 " />
            <p className="text-slate-700 font-medium text-xl text-center ">
              You do not have any Edducation yet, Add an educations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
