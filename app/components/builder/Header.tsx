"use client";
import { handleUpdateResumePrivacy } from "@/actions/serverAction";
import { Resume } from "@/app/generated/prisma/client";
import {
  ArrowLeftIcon,
  Download,
  Eye,
  Loader2,
  Lock,
  Share,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import toast from "react-hot-toast";

export const Header = ({
  resume,
}: {
  resume: Pick<Resume, "id" | "title" | "isPublic">;
}) => {
  const router = useRouter();
  const [isPending, startTrasnition] = useTransition();
  const [isDownloading, startDownloadTransition] = useTransition();

  function handleSwitchPrivacy() {
    startTrasnition(async () => {
      const res = await handleUpdateResumePrivacy(resume.id, !resume.isPublic);
      if (!res.success) {
        toast.error(`Something went wrong  error: ${res?.error}`);
        return;
      }
      toast.success("Resume Updated!");
      router.push(`/myDashboard/builder/${resume.id}`);
    });
  }

  function handleDownload() {
    startDownloadTransition(async () => {
      const res = await fetch("/api/download", {
        method: "POST",
        body: JSON.stringify({
          resumeId: resume.id.toString(),
        }),
      });
      const data = await res.blob();
      const url = window.URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${resume.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/viewer/${resume.id}`,
      );
      toast.success("Link Copied to Clipboard!");
    } catch (error) {
      console.error("Failed to copy resume link:", error);
      toast.error(
        "Could not copy the link. Check your browser clipboard permissions.",
      );
    }
  }
  return (
    <header
      className="w-full h-fit p-4 flex flex-col md:flex-row items-center justify-between gap-2 col-span-2
    "
    >
      <button
        onClick={() => router.push("/myDashboard")}
        className="text-slate-400 font-normal text-base flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <ArrowLeftIcon size={24} /> Back to Dashboard
      </button>
      <div className="w-fit h-fit flex items-center justify-center gap-1.5">
        <button
          onClick={handleSwitchPrivacy}
          className="text-blue-400 text-sm font-normal flex items-center justify-center gap-1 bg-linear-to-br from-indigo-100/70 to-indigo-300/70  rounded-lg sm:text-base p-1 sm:p-2 cursor-pointer px-2 sm:px-4"
        >
          {isPending && <Loader2 size={24} className="animate-spin" />}
          {resume.isPublic ? (
            <>
              <Eye size={24} /> Public{" "}
            </>
          ) : (
            <>
              <Lock size={24} /> Private
            </>
          )}
        </button>
        {resume.isPublic && (
          <button
            className="text-blue-400 text-sm font-normal flex items-center justify-center gap-1 bg-linear-to-br from-indigo-100/70 to-indigo-300/70  rounded-lg sm:text-base p-1 sm:p-2 cursor-pointer px-2 sm:px-4"
            onClick={handleCopy}
          >
            <Share size={24} /> Share
          </button>
        )}
        <button
          onClick={handleDownload}
          className="text-green-600 text-sm font-normal flex items-center justify-center gap-1 bg-linear-to-br from-green-300/70 to-green-500/70 rounded-lg sm:text-base p-1 sm:p-2 cursor-pointer px-2 sm:px-4"
        >
          {isDownloading && <Loader2 size={24} className="animate-spin" />}
          <Download size={24} />
          Download
        </button>
      </div>
    </header>
  );
};
