"use client";

import {
  Link,
  LocateIcon,
  Mail,
  Phone,
  Power,
  Trash,
  User,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { CldImage } from "next-cloudinary";
import { PersonalInfoType } from "@/lib/zod";

export const PersonalInfo = ({
  personalInfo,
  onChangeAction,
  changeRemovedAction,
  isRemoved,
  accentColor,
}: {
  personalInfo: PersonalInfoType | null;
  onChangeAction: (key: string, value: string) => void;
  changeRemovedAction: () => void;
  isRemoved: boolean;
  accentColor: string;
}) => {
  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (files && files.length > 0) {
      console.log(files[0]);
      if (!files[0].type.startsWith("image/")) {
        console.log("Please Select an Image type");
      }
      const formData = new FormData();
      formData.append("file", files[0]);
      formData.append("upload_preset", "ResumeBuilder");
      try {
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/dtjszaypd/image/upload`,
          {
            method: "POST",
            body: formData,
          },
        );
        if (!res.ok) {
          console.log("ERROR OCCURED When UPLOADING A FILE");
        }
        const data = await res.json();
        console.log("IMAGE UPLOADED!");
        onChangeAction("image", data.public_id);
      } catch (err) {
        console.log(err);
      }
    }
  }

  console.log("personalInfo", personalInfo);

  return (
    <div className="w-full h-fit">
      <h2 className="text-black font-semibold  text-lg capitalize ">
        Peronsal Information
      </h2>
      <p className="text-slate-400 font-normal text-base capitalize mb-2">
        Please fill your personal information.
      </p>
      <div className="w-full h-fit flex items-center justify-start gap-2 my-2.5">
        {personalInfo?.image ? (
          <>
            <div className="w-15 h-15 rounded-full border overflow-hidden border-slate-600 text-slate-600 bg-transparent">
              {isRemoved ? (
                <CldImage
                  src={personalInfo.image}
                  alt="user_png"
                  width={"60"}
                  height={"60"}
                  gravity="face"
                  crop="auto"
                  className=" rounded-full"
                  removeBackground
                />
              ) : (
                <CldImage
                  src={personalInfo.image}
                  alt="user_png"
                  width={"60"}
                  crop="auto"
                  height={"60"}
                  gravity="face"
                  background={"lightblue"}
                  className=" rounded-full"
                />
              )}
            </div>
            <div className="w-fit h-fit flex flex-col items-start justify-center gap-1">
              <div className="w-fit h-fit flex items-center justify-start gap-2">
                <button
                  onClick={() => onChangeAction("image", "")}
                  className="cursor-pointer text-slate-500 font-normal text-sm bg-linear-to-tl from-red-100 to-red-200 hover:text-red-600 transition-all duration-300 ease-in-out flex items-center justify-start gap-1 px-2.5 py-1.5 rounded-lg"
                >
                  <Trash size={24} /> Delete Image
                </button>
              </div>
              <div className="w-fit h-fit flex items-center justify-start gap-2 ">
                <input
                  onChange={(e) => {
                    changeRemovedAction();
                    console.log(e.target.value);
                  }}
                  checked={isRemoved ? true : false}
                  type="checkbox"
                  name="isCurrent"
                  id=""
                />
                <span className="text-slate-500 font-normal text-sm">
                  Remove Background
                </span>
              </div>
            </div>
          </>
        ) : (
          <label
            htmlFor="image"
            className="w-full h-fit flex items-center justify-start gap-1.5 cursor-pointer"
          >
            <div className="w-15 h-15 flex items-center justify-center rounded-full border border-slate-600 text-slate-600 bg-transparent">
              <User size={28} />
            </div>
            <span className="text-slate-600 font-normal text-base capitalize">
              Upload your picture
            </span>
            <input
              onChange={async (e) => await handleImageUpload(e)}
              type="file"
              id="image"
              className="hidden"
              accept=".jpg,.png,.webp,.jpeg"
            />
          </label>
        )}
      </div>
      <form action="">
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Full Name"
        >
          <User size={18} /> Full Name <span className="text-red-500 ">*</span>
        </label>
        <input
          required
          type="text"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="Mohamed Ali"
          value={personalInfo?.fullName ?? ""}
          name="fullName"
          id="Full Name"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Email"
        >
          <Mail size={18} /> Email <span className="text-red-500 ">*</span>
        </label>
        <input
          required
          type="text"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="example@gmail.com"
          value={personalInfo?.email ?? ""}
          name="email"
          id="Email"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Phone"
        >
          <Phone size={18} /> Phone<span className="text-red-500 ">*</span>
        </label>
        <input
          type="text"
          required
          value={personalInfo?.phone ?? ""}
          name="phone"
          id="Phone"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="+213489530835"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Location"
        >
          <LocateIcon size={18} /> Location
          <span className="text-red-500 ">*</span>
        </label>
        <input
          required
          type="text"
          value={personalInfo?.location ?? ""}
          name="location"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="NY,Algeria"
          id="Location"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="LinkedIn"
        >
          <FaLinkedin size={18} /> LinkedIn
        </label>
        <input
          type="text"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="https://lsadaijad,com"
          value={personalInfo?.linkedin ?? ""}
          name="linkedin"
          id="LinkedIn"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Website"
        >
          <Link size={18} /> Protofilio
        </label>
        <input
          type="text"
          value={personalInfo?.website ?? ""}
          name="website"
          id="Website"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="https://portofilio.com"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
        <label
          className="text-base text-slate-700 font-normal flex items-center justify-start gap-2 mb-2"
          htmlFor="Profession"
        >
          <Power size={18} /> Profession<span className="text-red-500 ">*</span>
        </label>
        <input
          required
          type="text"
          value={personalInfo?.profession ?? ""}
          name="profession"
          id="Profession"
          onChange={(e) => onChangeAction(e.target.name, e.target.value)}
          placeholder="Full-Stack Web Dev"
          className="w-full text-black h-8 text-base mb-4 rounded-lg outline-none placeholder:text-slate-400 ring-slate-400/40 ring-2 focus-within:ring-indigo-400 pl-2"
        />
      </form>
    </div>
  );
};
