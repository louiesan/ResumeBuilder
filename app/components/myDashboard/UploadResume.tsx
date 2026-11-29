"use client";
import { Loader2, Paperclip, UploadIcon, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { MouseEventHandler, useState, useTransition } from "react";
import toast from "react-hot-toast";

export const UploadModel = ({
  closeModelAction,
}: {
  closeModelAction: () => void;
}) => {
  const [file, setFile] = useState<File | null>(null);

  const router = useRouter();
  const [isPending, startTrans] = useTransition();

  function handlingUpload() {
    if (!file || file.type !== "application/pdf") {
      return toast.error("Please select a pdf file");
    }
    const formData = new FormData();
    formData.append("file", file);
    startTrans(async () => {
      const res = await fetch("/api/extract-resume-data", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        toast.success("uploaded successfully!");
        router.push(`/myDashboard/builder/${data?.resumeId}`);
      }
      console.log(data);
      console.error(data.error);
    });
  }

  return (
    <>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-lg p-4 z-100">
        <button
          onClick={closeModelAction}
          className="absolute top-2 right-2 text-slate-500 hover:text-slate-700 cursor-pointer transition-all duration-300 ease-in bg-slate-500/10 hover:bg-slate-500/70 rounded-lg p-2"
        >
          <X size={24} />
        </button>
        <h2 className="text-black text-2xl font-medium text-center my-2.5">
          Upload Resume
        </h2>

        {file ? (
          <label
            htmlFor="file-upload"
            className="w-full h-40 rounded-xl border-2 group cursor-pointer border-dashed border-indigo-200 hover:border-indigo-400 bg-white flex items-center justify-center gap-2.5 flex-col transition-all duration-300 ease-in-out  "
          >
            <Paperclip
              size={40}
              className="text-indigo-200 group-hover:text-indigo-400 transition-all duration-300 ease-in-out"
            />
            <span className="text-slate-500 font-normal text-lg">
              {file.name}
            </span>
          </label>
        ) : (
          <label
            htmlFor="file-upload"
            className="w-full h-40 rounded-xl border-2 group cursor-pointer border-dashed border-indigo-200 hover:border-indigo-400 bg-white flex items-center justify-center gap-2.5 flex-col transition-all duration-300 ease-in-out  "
          >
            <UploadIcon
              size={40}
              className="text-indigo-200 group-hover:text-indigo-400 transition-all duration-300 ease-in-out"
            />
            <span className="text-slate-500 font-normal text-lg">
              Upload a file
            </span>
          </label>
        )}
        <input
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          type="file"
          id="file-upload"
          accept=".pdf"
          className="hidden"
        />
        <button
          type="button"
          onClick={handlingUpload}
          className="w-full text-white h-10 rounded-lg font-medium text-center flex items-center justify-center gap-2 bg-indigo-400 hover:bg-indigo-500 hover:scale-95 cursor-pointer my-2.5 transition-all duration-300 ease-in-out"
        >
          {isPending && <Loader2 size={22} className="animate-spin" />}
          Upload Resume
        </button>
      </div>
      <div
        onClick={closeModelAction}
        className="absolute top-0 left-0 w-full h-full bg-black/50 z-50 drop-shadow-lg drop-shadow-white/40 backdrop-blur-lg"
      />
    </>
  );
};
