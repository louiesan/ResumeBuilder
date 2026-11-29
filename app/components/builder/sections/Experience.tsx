import { Backpack, Loader2, Plus, Sparkles, Trash } from "lucide-react";
import React, { useState } from "react";
import { AIEnhance } from "./AiEnhanceF/aiEnhance";
import { experiencesType } from "@/lib/zod";

export const Experience = ({
  experiences,
  onChange,
}: {
  experiences: experiencesType[];
  onChange: (data: experiencesType[]) => void;
}) => {
  const handleAddExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
      isCurrent: false,
    };
    onChange([newExperience, ...experiences]);
  };

  const updateExperience = (
    index: number,
    key: string,
    value: string | Boolean,
  ) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [key]: value };
    onChange(updated);
  };

  const removeExperience = (index: number) => {
    const update = experiences.filter((_: any, ind: number) => ind !== index);
    onChange(update);
  };

  const [isLoading, setIsLoading] = useState(false);

  async function handleEnhance(index: number) {
    const description = experiences[index].description;

    if (!description && description.length < 10) {
      alert("too short sammury !");
    }
    console.log(description);

    try {
      setIsLoading(true);
      const enhancedDescription = await AIEnhance(description);
      updateExperience(index, "description", enhancedDescription);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="w-full h-fit ">
      <div className="w-full h-fit flex items-center justify-between gap-2 my-5">
        <div className="w-fit h-fit">
          <h2 className="text-black font-semibold  text-lg capitalize ">
            Professional Experience
          </h2>
          <p className="text-slate-400 font-normal text-base capitalize mb-2">
            Add your job experience.
          </p>
        </div>
        <button
          onClick={handleAddExperience}
          className="w-fit h-fit px-4 py-2 rounded-lg text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm"
        >
          <Plus size={20} /> Add Experience
        </button>
      </div>
      <div className="w-full h-fit my-1.5">
        {experiences && experiences.length > 0 ? (
          experiences.map((exp, index: number) => (
            <div
              key={index}
              className="w-full h-fit my-2 ring-1.5 p-4 rounded-lg ring-1 ring-neutral-500 hover:ring-indigo-500 transition-all duration-300 ease-in"
            >
              <div className="w-full h-fit flex items-center justify-between">
                <h2 className="text-black font-semibold text-lg">
                  Experience #{index + 1}
                </h2>
                <button
                  onClick={() => removeExperience(index)}
                  className="text-lg cursor-pointer"
                >
                  <Trash size={20} color="red" />
                </button>
              </div>
              <div className="w-full h-fit grid grid-cols-2 gap-1.5">
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="company"
                  >
                    Company
                  </label>
                  <input
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="Company"
                    value={experiences[index].company ?? ""}
                    name="company"
                    id="company"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="position"
                  >
                    Position
                  </label>
                  <input
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="Job Title"
                    value={experiences[index].position ?? ""}
                    name="position"
                    id="position"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="start_date"
                  >
                    Start Date
                  </label>
                  <input
                    required
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    type="date"
                    value={experiences[index].startDate ?? ""}
                    name="startDate"
                    id="start_date"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="end_date"
                  >
                    End Date
                  </label>
                  <input
                    required
                    onChange={(e) =>
                      updateExperience(index, e.target.name, e.target.value)
                    }
                    type="date"
                    placeholder="end_date"
                    value={experiences[index].endDate ?? ""}
                    name="endDate"
                    id="end_date"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
              </div>
              <div className="w-full h-fit flex items-center justify-start gap-2 ">
                <input
                  onChange={(e) => {
                    updateExperience(
                      index,
                      e.target.name,
                      e.target.checked ? true : false,
                    );
                    console.log(e.target.value);
                  }}
                  // value={exp.is_current ? true : false }
                  checked={experiences[index].isCurrent ? true : false}
                  type="checkbox"
                  name="isCurrent"
                  id=""
                />
                <span className="text-slate-500 font-normal text-sm">
                  Currenlty Working In
                </span>
              </div>
              <div className="w-full h-fit flex items-center justify-between my-2.5">
                <h2 className="text-black font-semibold text-lg">
                  Job Description
                </h2>
                <button
                  disabled={isLoading}
                  onClick={async () => await handleEnhance(index)}
                  className={`w-fit h-fit px-4 py-2 rounded-lg text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm ${isLoading && " pointer-events-none opacity-60"}`}
                >
                  {isLoading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Sparkles size={20} />
                  )}{" "}
                  AI Enhanced
                </button>
              </div>
              <textarea
                name="description"
                disabled={isLoading}
                onChange={(e) =>
                  updateExperience(index, e.target.name, e.target.value)
                }
                value={experiences[index].description || ""}
                rows={5}
                className={`w-full h-fit p-2 rounded-lg ring-1 ring-neutral-500 focus-within:ring-indigo-500 outline-none transition-colors
       text-black font-normal resize-none ${isLoading && "pointer-events-none opacity-60"}`}
                placeholder="Describe your job..."
              />
            </div>
          ))
        ) : (
          <div className="w-full h-fit p-5 ring-1 ring-neutral-600/60 rounded-lg flex flex-col items-center justify-center gap-2.5">
            <Backpack size={50} className="text-slate-700" />
            <p className="text-slate-700 font-medium text-xl text-center">
              You do not have any job experience yet, Add an experience.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
