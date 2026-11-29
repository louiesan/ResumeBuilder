import { handleUpdateResume } from "@/actions/serverAction";
import { Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";

export const EditTitle = ({
  selectedResume,
  closeModel,
}: {
  selectedResume: any;
  closeModel: () => void;
}) => {
  const [title, setTitle] = useState(selectedResume.title);
  const [isPending, startTransition] = useTransition();
  const [note, setNote] = useState("");
  const router = useRouter();
  console.log("selectedResume", selectedResume);
  const isTitleValid = title.trim().length > 3;

  function handleUpdate() {
    if (!isTitleValid) return;
    startTransition(async () => {
      const res = await handleUpdateResume({ ...selectedResume, title });
      if (!res.success) {
        window.alert(res.error);
      }
      router.push("/myDashboard");
      toast.success("Title Updated !");
      closeModel();
    });
  }

  useEffect(() => {
    if (!isTitleValid) {
      setNote("The minimum is 3 characters!");
    } else {
      setNote("");
    }
  }, [title]);

  return (
    <>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-lg p-4 z-100">
        <button
          onClick={closeModel}
          className="absolute top-2 right-2 text-slate-500 hover:text-slate-700 cursor-pointer transition-all duration-300 ease-in bg-slate-500/10 hover:bg-slate-500/70 rounded-lg p-2"
        >
          <X size={24} />
        </button>
        <h2 className="text-black text-2xl font-medium text-center my-2.5">
          Edit Resume Title
        </h2>
        <input
          type="text"
          placeholder="Resume Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full h-10 px-2.5 rounded-lg bg-slate-400/60 outline-none ring-2 ring-gray-300/60 focus-within:ring-indigo-400 placeholder:text-slate-700 my-2.5 transition-all duration-300 ease-in-out"
        />
        <button
          disabled={!isTitleValid || isPending}
          onClick={handleUpdate}
          className="w-full text-white h-10 rounded-lg font-medium text-center flex items-center justify-center gap-2 bg-green-400 hover:bg-green-500 hover:scale-95 cursor-pointer my-2.5 transition-all duration-300 ease-in-out"
        >
          {isPending && <Loader2 size={22} className="animate-spin" />}Save
          Changes
        </button>
        {note && note.length > 0 && (
          <p className="w-full h-fit text-center my-1.5 text-gray-500 text-lg font-normal">
            {note}
          </p>
        )}
      </div>
      <div
        onClick={closeModel}
        className="absolute top-0 left-0 w-full h-full bg-black/50 z-50 drop-shadow-lg drop-shadow-white/40 backdrop-blur-lg"
      />
    </>
  );
};
