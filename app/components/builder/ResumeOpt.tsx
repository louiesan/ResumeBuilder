import { useRef, useState } from "react";
import useOutsideClick from "./hooks/useOutsideClick";

export const ResumeOpt = ({
  changeColor,
  changeTemplate,
}: {
  changeColor: (color: string) => void;
  changeTemplate: (template: string) => void;
}) => {
  const [isColor, setIsColor] = useState(false);
  const [isTemplate, setIsTemplate] = useState(false);
  const colorRef = useRef(null);
  const templateRef = useRef(null);

  const colors = ["#f77f00", "#1d3557", "#a2d2ff", "#3a0ca3", "#212529"];
  const template = [
    {
      title: "minimal-image",
      description:
        " A clean and simple template with a profile image, suitable for creative professionals.",
    },
    {
      title: "minimal-template",
      description:
        " A clean and simple template, suitable for entry-level professionals.",
    },
    {
      title: "modern-template",
      description:
        " A modern and sleek template with a focus on design and layout.",
    },
    {
      title: "TechDev-template",
      description:
        "TechDev A template designed for engineering and technical professionals.",
    },
    {
      title: "Marketing-template",
      description:
        "A bold marketing-focused layout with clean sections, strong typography, and polished contact styling.",
    },
    {
      title: "Excessive-template",
      description:
        "Excessive template designed for creative and editorial professionals.",
    },
    {
      title: "SideBar-template",
      description:
        "Modern Sidebar template designed for polished, professional resumes.",
    },
    {
      title: "Designer-template",
      description:
        "Designer template designed for creative and design professionals.",
    },
    {
      title: "Golden-template",
      description:
        "Premium template designed for creative and design professionals.",
    },
    {
      title: "academic-template",
      description:
        "Academic template designed for scholars, researchers, and education professionals.",
    },
  ];

  useOutsideClick(colorRef, () => setIsColor(false));
  useOutsideClick(templateRef, () => setIsTemplate(false));

  return (
    <div className="w-full h-fit flex items-center justify-between sm:justify-start gap-2 relative z-1">
      <button
        onClick={() => setIsColor(true)}
        className="w-fit h-fit px-2.5 py-1 rounded-lg bg-linear-to-bl from-orange-100 to-orange-300 text-slate-700 font-normal cursor-pointer hover:scale-105 transition-all duration-300 ease-in"
      >
        Accent Color
      </button>
      <button
        onClick={() => setIsTemplate(true)}
        className="w-fit h-fit px-2.5 py-1 rounded-lg bg-linear-to-bl from-indigo-100 to-indigo-300  text-white font-normal cursor-pointer hover:scale-105 transition-all duration-300 ease-in"
      >
        Templates
      </button>
      {isColor && (
        <div
          ref={colorRef}
          className="w-full h-fit grid grid-cols-2 rounded-lg gap-2.5 p-4 absolute top-full left-0 z-10 bg-white drop-shadow-lg drop-shadow-gray-600/20"
        >
          {colors.map((color) => (
            <button
              onClick={() => {
                setIsColor(false);
                changeColor(color);
              }}
              key={color}
              className="w-full h-20 rounded-lg ring-2 ring-neutral-500/50 cursor-pointer flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all duration-300 ease-in"
            >
              <div
                className={`w-8 h-8 rounded-full `}
                style={{ background: color }}
              />
              <span className="text-base font-normal text-slate-500">
                {color}
              </span>
            </button>
          ))}
        </div>
      )}
      {isTemplate && (
        <div
          ref={templateRef}
          className="w-full h-fit max-h-90 overflow-y-scroll flex flex-col rounded-lg gap-2.5 p-4 absolute top-full left-0 z-10 bg-white drop-shadow-lg drop-shadow-gray-600/20"
        >
          {template.map((template, index) => (
            <button
              onClick={() => {
                setIsTemplate(false);
                changeTemplate(template.title);
              }}
              key={index}
              className="w-full h-fit rounded-lg ring-1 ring-neutral-500/50 p-2 cursor-pointer flex flex-col items-start justify-center gap-2 hover:scale-102 transition-all duration-300 ease-in"
            >
              <span className="text-lg text-left font-medium text-slate-500">
                {template.title}
              </span>
              <span className="text-sm font-light text-left p-4 bg-neutral-200/40 border border-slate-400/50 rounded-lg text-black">
                {template.description}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
