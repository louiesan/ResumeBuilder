"use client";

import { Plus, Upload } from "lucide-react";
import { CreationModel } from "./CreationModel";
import { useState } from "react";
import { UploadModel } from "./UploadResume";

export const ResumeComponents = ({ userId }: { userId: string }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  return (
    <>
      <div className="w-full h-fit flex items-center justify-between px-2.5 sm:justify-start gap-4">
        <button
          onClick={() => setIsCreating(true)}
          className="w-40 h-55 rounded-lg flex items-center justify-center gap-2.5 flex-col cursor-pointer hover:scale-102 transition-all duration-300 border border-[#DEDEE0]"
        >
          <div className="w-10 h-10  rounded-full flex items-center justify-center bg-linear-to-tr from-blue-400 to-blue-600 text-white">
            <Plus size={20} color="white" />
          </div>
          <span className="text-slate-600 font-light capitalize text-lg">
            Create Resume
          </span>
        </button>
        <button
          onClick={() => setIsUploading(true)}
          className="w-40 h-55 rounded-lg flex items-center justify-center gap-2.5 flex-col cursor-pointer hover:scale-102 transition-all duration-300 border border-[#DEDEE0]"
        >
          <div className="w-10 h-10  rounded-full flex items-center justify-center bg-linear-to-tr from-violet-400 to-violet-600 text-white">
            <Upload size={20} color="white" />
          </div>
          <span className="text-slate-600 font-light capitalize text-lg">
            Upload Existing
          </span>
        </button>
      </div>
      {isCreating && (
        <CreationModel
          userId={userId}
          closeModel={() => setIsCreating(false)}
        />
      )}
      {isUploading && (
        <UploadModel closeModelAction={() => setIsUploading(false)} />
      )}
    </>
  );
};
