import {
  GraduationCap,
  Loader2,
  Plus,
  Projector,
  Sparkles,
  Trash,
} from "lucide-react";
import React, { useState } from "react";
import { AIEnhance } from "./AiEnhanceF/aiEnhance";
import { projectsType } from "@/lib/zod";
// name: "Invoicr - Invoice Management System",
//         type: "Web Application (FinTech)",
//         description:
//           "Invoicr is a secure web platform that allows freelancers and small businesses to generate, track, and automate professional invoices. Built with Node.js, MongoDB, and Stripe integration.",

export const Projects = ({
  projects,
  onChange,
}: {
  projects: projectsType[];
  onChange: (data: projectsType[]) => void;
}) => {
  const handleAddProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
    };
    onChange([newProject, ...projects]);
  };

  const updateProject = (index: number, key: string, value: string) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [key]: value };
    onChange(updated);
  };

  const removeProject = (index: number) => {
    const update = projects.filter((_: any, ind: number) => ind !== index);
    onChange(update);
  };

  const [isLoading, setIsLoading] = useState(false);

  async function handleEnhance(index: number) {
    const description = projects[index].description;

    if (!description && description.length < 10) {
      alert("too short sammury !");
    }
    console.log(description);

    try {
      setIsLoading(true);
      const enhancedDescription = await AIEnhance(description);
      updateProject(index, "description", enhancedDescription);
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
            Projects
          </h2>
          <p className="text-slate-400 font-normal text-base capitalize mb-2">
            Add your Projects.
          </p>
        </div>
        <button
          onClick={handleAddProject}
          className="w-fit h-fit px-4 py-2 rounded-lg text-indigo-400 bg-linear-to-tl from-violet-200 to-purple-200 flex items-center justify-center gap-1 cursor-pointer text-sm"
        >
          <Plus size={20} /> Add Experience
        </button>
      </div>
      <div className="w-full h-fit my-1.5">
        {projects && projects.length > 0 ? (
          projects.map((prj, index: number) => (
            <div
              key={index}
              className="w-full h-fit my-2 ring-1.5 p-4 rounded-lg ring-1 ring-neutral-500 hover:ring-indigo-500 transition-all duration-300 ease-in"
            >
              <div className="w-full h-fit flex items-center justify-between my-1.5">
                <h2 className="text-black font-semibold text-lg">
                  Project #{index + 1}
                </h2>
                <button
                  onClick={() => removeProject(index)}
                  className="text-lg cursor-pointer"
                >
                  <Trash size={20} color="red" />
                </button>
              </div>
              <div className="w-full h-fit grid grid-cols-1 gap-1.5">
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    onChange={(e) =>
                      updateProject(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="Invoicr - Invoice Management System"
                    value={prj.name ?? ""}
                    name="name"
                    id="name"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="flex flex-col items-start justify-center gap-1">
                  <label
                    className="text-slate-800 font-normal text-base"
                    htmlFor="type"
                  >
                    Type
                  </label>
                  <input
                    onChange={(e) =>
                      updateProject(index, e.target.name, e.target.value)
                    }
                    required
                    type="text"
                    placeholder="Web Application (FinTech)"
                    value={prj.type ?? ""}
                    name="type"
                    id="type"
                    className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
                  />{" "}
                </div>
                <div className="w-full h-fit flex items-center justify-between my-2.5">
                  <h2 className="text-black font-semibold text-lg">
                    Project Description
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
                  onChange={(e) =>
                    updateProject(index, e.target.name, e.target.value)
                  }
                  value={prj.description || ""}
                  rows={5}
                  className={`w-full h-fit p-2 rounded-lg ring-1 ring-neutral-500 focus-within:ring-indigo-500 outline-none transition-colors
       text-black font-normal resize-none ${isLoading && "pointer-events-none opacity-60"}`}
                  placeholder="Describe your project..."
                />
              </div>
            </div>
          ))
        ) : (
          <div className="w-full h-fit p-5 ring-1 ring-neutral-600/60 rounded-lg flex flex-col items-center justify-center gap-2.5">
            <Projector size={50} className="text-slate-700 " />
            <p className="text-slate-700 font-medium text-xl text-center ">
              You do not have any Project yet, Add your Projects.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
