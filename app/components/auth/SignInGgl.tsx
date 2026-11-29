import { SignInWGgl } from "@/actions/serverAction";
import { FcGoogle } from "react-icons/fc";

export const SignInGgl = ({ isSignIn }: { isSignIn: boolean }) => {
  const styles = {
    opacity: `${isSignIn ? "0.6" : "1"}`,
    pointer_events: isSignIn ? "none" : "auto",
  };
  return (
    <form action={SignInWGgl}>
      <button
        disabled={isSignIn}
        type="submit"
        style={styles}
        className="w-full h-12 rounded-full bg-white flex items-center gap-2.5 my-5 justify-center cursor-pointer text-black text-xl font-normal hover:scale-105 transition-all duration-300 ease-in-out"
      >
        <FcGoogle size={20} />
        <span>Continue with Google</span>
      </button>{" "}
    </form>
  );
};
