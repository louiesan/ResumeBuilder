"use client";
import { Loader2, Pen, Trash } from "lucide-react";
import { TiDocumentText } from "react-icons/ti";
import { EditTitle } from "./EditTitle";
import { useState, useTransition } from "react";
import Link from "next/link";
import { handleDeleteResume } from "@/actions/serverAction";
import { Resume } from "@/app/generated/prisma/browser";

export const ResumeCard = ({ Resumes }: { Resumes: Resume[] }) => {
  const colors = [
    "from-blue-400 to-blue-600",
    "from-violet-400 to-violet-600",
    "from-pink-400 to-pink-600",
    "from-green-400 to-green-600",
    "from-yellow-400 to-yellow-600",
  ];
  const [isEditing, setIsEditing] = useState(false);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(resumeId: number) {
    startTransition(async () => {
      const res = await handleDeleteResume(resumeId);
      if (!res.success) {
        window.alert(res.error);
        return;
      }
      console.log(`RESUME ${res.data?.resumeId} Succesefully DELETED!`);
    });
  }

  return (
    <>
      <div className="w-full h-fit flex items-center sm:justify-start justify-between px-2.5 flex-wrap gap-4">
        {Resumes && Resumes.length > 0 ? (
          Resumes.map((resume: Resume, index) => (
            <div
              key={resume.id}
              className={`w-40 h-55 relative rounded-lg flex items-center justify-center gap-2.5 flex-col bg-linear-to-br ${colors[index % colors.length]} cursor-pointer hover:scale-102 transition-all duration-300 border border-black`}
            >
              <div className="w-fit h-fit z-5 flex items-center justify-center gap-2.5 absolute top-2 right-2">
                <button
                  onClick={() => {
                    setSelectedResume(resume);
                    setIsEditing(true);
                  }}
                  className="z-10 p-2 rounded-sm bg-white/5 border border-white/10 text-gray-400 hover:scale-105 hover:text-gray-600 transition-all duration-300 ease-in cursor-pointer"
                >
                  <Pen size={20} />
                </button>
                <button
                  onClick={() => handleDelete(resume.id)}
                  disabled={isPending}
                  className="z-10 p-2 rounded-sm bg-white/5 border border-white/10 text-gray-400 hover:scale-105 hover:text-red-600 transition-all duration-300 ease-in cursor-pointer"
                >
                  {isPending ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Trash size={20} />
                  )}
                </button>
              </div>
              <Link
                className="flex flex-col items-center justify-center gap-2"
                href={`/myDashboard/builder/${resume.id}`}
              >
                <div
                  className={`w-10 h-10 bg-linear-to-tl ${colors[(index + 3) % colors.length]} rounded-full flex items-center justify-center text-white`}
                >
                  <TiDocumentText size={24} color="white" />
                </div>
                <span className="text-white font-light capitalize text-lg">
                  {resume.title}
                </span>
              </Link>
            </div>
          ))
        ) : (
          <span className="text-slate-600 font-light capitalize text-lg">
            No Resumes Found
          </span>
        )}
      </div>
      {isEditing && (
        <EditTitle
          selectedResume={selectedResume}
          closeModel={() => setIsEditing(false)}
        />
      )}
    </>
  );
};
