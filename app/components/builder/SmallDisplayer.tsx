import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { FaFileAlt } from "react-icons/fa";

export const SmallDisplayer = ({
  switchSt,
  setSwitchStAction,
}: {
  switchSt: string;
  setSwitchStAction: (val: string) => void;
}) => {
  return (
    <div
      className={`w-full h-15 rounded-lg grid lg:hidden grid-cols-2 bg-slate-800 text-white font-normal before:absolute before:w-1/2 before:h-full before:top-0 overflow-hidden relative ${switchSt === "edit" ? "before:left-0" : "before:left-1/2"} before:z-1 before:bg-white/50 z-0 before:transition-all before:duration-300 before:ease-in-out`}
    >
      <button
        onClick={() => setSwitchStAction("edit")}
        className="w-full h-full flex items-center justify-center   hover:bg-slate-600 cursor-pointer   transition-colors duration-300 z-2"
      >
        <CiEdit size={23} />
      </button>
      <button
        onClick={() => setSwitchStAction("display")}
        className="w-full h-full flex items-center justify-center   hover:bg-slate-600 cursor-pointer   transition-colors duration-300 z-2"
      >
        <FaFileAlt size={23} />
      </button>
    </div>
  );
};
