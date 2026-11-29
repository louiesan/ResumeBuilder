import { Loader2, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { AIEnhance } from "./AiEnhanceF/aiEnhance";

export const Summary = ({
  summary,
  onChange,
}: {
  summary: string;
  onChange: (key: string, value: string) => void;
}) => {
  const [isLoading, setIsLoading] = useState(false);

  async function handleEnhance() {
    if (!summary && summary.length < 10) {
      alert("too short sammury !");
    }
    console.log(summary);

    try {
      setIsLoading(true);
      const enhancedSummary = await AIEnhance(summary);
      onChange("professionalSummary", enhancedSummary);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full h-fit">
      <div className="w-full h-fit flex items-center justify-between gap-2">
        <div className="w-fit h-fit">
          <h2 className="text-black font-semibold  text-lg capitalize ">
            Professional Summary
          </h2>
          <p className="text-slate-400 font-normal text-base capitalize mb-2">
            Add Summary for your resume here.
          </p>
        </div>
        <button
          disabled={isLoading}
          onClick={async () => await handleEnhance()}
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
        value={summary}
        onChange={(e) => onChange(e.target.name, e.target.value)}
        name="professionalSummary"
        rows={6}
        disabled={isLoading}
        className={`w-full h-fit p-2 placeholder:text-slate-500 rounded-lg ring-1 ring-neutral-500 focus-within:ring-indigo-500 outline-none transition-colors
       text-black font-normal resize-none ${isLoading && " pointer-events-none opacity-60"}`}
        placeholder="Write a brief summary of your professional background and key skills..."
      />
      <p className="text-slate-500 font-normal text-sm mt-2">
        <span className="font-semibold">Tips: </span>Highlight your most
        relevant experience and skills, and tailor your summary to the job
        you're applying for.
      </p>
    </div>
  );
};
