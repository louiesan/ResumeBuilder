import { RegisterObject, TSRegisterObject } from "@/lib/zod";
import { Eye, EyeClosed, Lock, Mail, User } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export const CredentialsSignUp = ({
  isSignIn,
  loadingAction,
}: {
  isSignIn: boolean;
  loadingAction: (val: boolean) => void;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const [registerObj, setRegisterObj] = useState<TSRegisterObject>({
    email: "",
    name: "",
    password: "",
  });
  const [showPwd, setShowPwd] = useState(false);

  const isValidated = RegisterObject.safeParse(registerObj);
  console.log(isValidated.error);

  const styles = {
    opacity: `${isSignIn || !isValidated.success ? "0.6" : "1"}`,
    pointer_events: isSignIn || !isValidated.success ? "none" : "auto",
  };

  async function handleRegister() {
    try {
      setIsLoading(true);
      loadingAction(true);
      const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(registerObj),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      if (res.ok) {
        console.log(data.user);
        router.push("/signin");
      } else {
        setError(data.msg);
      }
    } catch (err) {
      console.error(err);
      setError(`something went wrong!`);
    } finally {
      loadingAction(false);
      setIsLoading(false);
    }
  }

  function handleChange(key: string, value: string) {
    setRegisterObj((pre) => ({
      ...pre,
      [key]: value,
    }));
  }
  return (
    <form action={handleRegister}>
      <h2 className="text-white font-bold text-4xl text-center my-5">
        Sign Up
      </h2>
      <p className="text-gray-400 font-normal text-lg text-center mb-5">
        Please Register to continue
      </p>{" "}
      <div className="w-full h-12 mt-6 flex items-center gap-2 pl-6 ring-2 bg-white/5 ring-white/10 focus-within:ring-indigo-600 rounded-full overflow-hidden ">
        <User size={20} color="gray" />
        <input
          type="text"
          name="name"
          onChange={(e) => handleChange(e.target.name, e.target.value)}
          value={registerObj.name}
          id=""
          placeholder="Enter your username"
          className="text-white placeholder:text-gray-300/30 font-normal w-full h-full bg-transparent outline-none"
        />
      </div>
      <div className="w-full h-12 flex items-center gap-2 mt-5 pl-6 ring-2 bg-white/5 ring-white/10 focus-within:ring-indigo-600 rounded-full overflow-hidden ">
        <Mail size={20} color="gray" />
        <input
          type="text"
          name="email"
          onChange={(e) => handleChange(e.target.name, e.target.value)}
          value={registerObj.email}
          id=""
          placeholder="example@domain.com"
          className="text-white placeholder:text-gray-300/30 font-normal w-full h-full bg-transparent outline-none"
        />
      </div>
      <div className="w-full h-12 mt-6 flex items-center gap-2 pl-6 ring-2 bg-white/5 ring-white/10 focus-within:ring-indigo-600 rounded-full overflow-hidden ">
        <Lock size={20} color="gray" />
        <input
          type={showPwd ? "text" : "password"}
          name="password"
          onChange={(e) => handleChange(e.target.name, e.target.value)}
          value={registerObj.password}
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
        type="submit"
        disabled={!isValidated.success || isSignIn}
        className="w-full h-12 text-center text-white bg-blue-600 font-normal capitalize text-2xl rounded-full cursor-pointer hover:bg-blue-400 transition-all duration-300 ease-in mt-5"
      >
        Sing Up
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
