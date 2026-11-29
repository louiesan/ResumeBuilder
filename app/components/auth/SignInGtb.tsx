import { SignInWGtb } from "@/actions/serverAction";
import { FaGithub } from "react-icons/fa";

export const SignInGtb = ({ isSignIn }: { isSignIn: boolean }) => {
  const styles = {
    opacity: `${isSignIn ? "0.6" : "1"}`,
    pointer_events: isSignIn ? "none" : "auto",
  };
  return (
    <form action={SignInWGtb}>
      <button
        style={styles}
        disabled={isSignIn}
        type="submit"
        className="w-full h-12 rounded-full bg-black flex items-center gap-2.5 mb-5 justify-center cursor-pointer text-white text-xl font-normal hover:scale-105 transition-all duration-300 ease-in-out"
      >
        <FaGithub size={20} />
        <span>Continue with Github</span>
      </button>{" "}
    </form>
  );
};
