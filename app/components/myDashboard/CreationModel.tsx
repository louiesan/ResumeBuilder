import { handleCreateResume } from "@/actions/serverAction";
import { Loader2, X } from "lucide-react";
import { useEffect, useState, useTransition } from "react";

export const CreationModel = ({
  closeModel,
  userId,
}: {
  closeModel: () => void;
  userId: string;
}) => {
  console.log(userId);

  const [title, setTitle] = useState("");
  const [valErro, setValErro] = useState("");
  const [isPending, startTransition] = useTransition();
  const handleClick = async () => {
    if (!title && !(title.length > 3)) return;
    startTransition(async () => {
      await handleCreateResume(title, userId);
    });
  };
  const isNotValidate = !!(valErro.length > 0);
  const styles = {
    opacity: isNotValidate ? "0.6" : "1",
    pointer_events: isNotValidate ? "none" : "auto",
  };
  useEffect(() => {
    if (title.length <= 3) {
      setValErro("title must have 4 char at minimum!");
    } else {
      setValErro("");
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
          Create Resume
        </h2>
        <input
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Resume Title"
          className="w-full h-10 px-2.5 rounded-lg text-black bg-slate-400/60 outline-none ring-2 ring-gray-300/60 focus-within:ring-indigo-400 placeholder:text-slate-700 my-2.5 transition-all duration-300 ease-in-out"
        />
        {valErro && valErro.length > 0 && (
          <p className="w-full h-fit text-center my-1.5 text-gray-500 text-lg font-normal">
            {valErro}
          </p>
        )}
        <button
          style={styles}
          disabled={isNotValidate}
          onClick={handleClick}
          className="w-full text-white h-10 rounded-lg font-medium text-center flex items-center justify-center gap-2 bg-indigo-400 hover:bg-indigo-500 hover:scale-95 cursor-pointer my-2.5 transition-all duration-300 ease-in-out"
        >
          {" "}
          {isPending && <Loader2 size={22} className="animate-spin" />}Save
          Create Resume
        </button>
      </div>
      <div
        onClick={closeModel}
        className="absolute top-0 left-0 w-full h-full bg-black/50 z-50 drop-shadow-lg drop-shadow-white/40 backdrop-blur-lg"
      />
    </>
  );
};
