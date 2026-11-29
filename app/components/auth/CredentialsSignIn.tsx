"use client";

import { SignInWCr } from "@/actions/serverAction";
import { SignInObject, TSignInObject } from "@/lib/zod";
import { Eye, EyeClosed, Loader2, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const CredentialsSignIn = ({
  isSignIn,
  loadingAction,
}: {
  isSignIn: boolean;
  loadingAction: (val: boolean) => void;
}) => {
  const [SignObj, setSignObj] = useState<TSignInObject>({
    email: "",
    password: "",
  });
  const router = useRouter();
  const [error, setError] = useState("");
  const [Loading, setIsLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const isValidated = SignInObject.safeParse(SignObj);
  const styles = {
    opacity: `${!isValidated.success || isSignIn ? "0.6" : "1"}`,
    pointer_events: !isValidated.success || isSignIn ? "none" : "auto",
  };

  async function handleSignIn() {
    setError("");
    try {
      loadingAction(true);
      setIsLoading(true);
      await SignInWCr(SignObj);
    } catch (err) {
      console.error(err);
      setError("Invalid Credentials!");
    } finally {
      loadingAction(false);
      setIsLoading(false);
      setSignObj({
        email: "",
        password: "",
      });
    }
  }

  return (
    <form action={handleSignIn}>
      <h2 className="text-white font-bold text-4xl text-center my-5">Login</h2>
      <p className="text-gray-400 font-normal text-lg text-center mb-5">
        Please Log in to continue
      </p>
      <div className="w-full h-12 flex items-center gap-2 pl-6 ring-2 bg-white/5 ring-white/10 focus-within:ring-indigo-600 rounded-full overflow-hidden ">
        <Mail size={20} color="gray" />
        <input
          onChange={(e) =>
            setSignObj((pre) => ({ ...pre, email: e.target.value }))
          }
          type="text"
          name=""
          id=""
          placeholder="example@domain.com"
          className="text-white placeholder:text-gray-300/30 font-normal w-full h-full bg-transparent outline-none"
        />
      </div>
      <div className="w-full relative h-12 mt-6 flex items-center gap-2 pl-6 ring-2 bg-white/5 ring-white/10 focus-within:ring-indigo-600 rounded-full overflow-hidden ">
        <Lock size={20} color="gray" />
        <input
          onChange={(e) =>
            setSignObj((pre) => ({ ...pre, password: e.target.value }))
          }
          type={showPwd ? "text" : "password"}
          name=""
          id=""
          placeholder="●●●●●●●"
          className="text-white placeholder:text-gray-300/30 font-normal w-full h-full bg-transparent outline-none"
        />
        <button
          type="button"
          onClick={() => setShowPwd((pre) => !pre)}
          className="w-fit h-fit px-2.5 cursor-pointer"
        >
          {!showPwd ? (
            <EyeClosed size={24} color="gray" className=" " />
          ) : (
            <Eye size={24} color="gray" className=" " />
          )}
        </button>
      </div>
      <button
        style={styles}
        disabled={!isValidated.success || isSignIn}
        className="w-full h-12 flex items-center justify-center gap-1.5 text-center text-white bg-blue-600 font-normal capitalize text-2xl rounded-full cursor-pointer hover:bg-blue-400 transition-all duration-300 ease-in mt-5"
      >
        {Loading ? (
          <Loader2 className="animate-spin" color="white" size={24} />
        ) : null}{" "}
        Log In
      </button>
      {error && error.length > 0 && (
        <p className="w-full my-2 h-fit text-center text-red-200 font-normal text-lg">
          {error}
        </p>
      )}
      <div className="relative my-8 text-center">
        <div className="absolute top-1/2 left-0 bg-white/10 w-1/2 h-px" />
        <div className="absolute top-1/2 right-0 bg-white/10 w-1/2 h-px" />
        <span className="w-fit h-fit bg-white/10 z-10 text-gray-400 px-2.5 text-center backdrop-blur-lg">
          Or Continue with
        </span>
      </div>
    </form>
  );
};
