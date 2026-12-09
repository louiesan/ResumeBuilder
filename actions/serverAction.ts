"use server";
import { auth, signIn } from "@/auth";
import prisma from "@/lib/prisma";
import { TResume, TSignInObject } from "@/lib/zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { AuthError } from "next-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getClientIp } from "next-request-ip";
import toast from "react-hot-toast";

export type ActionResponse<T = any> =
  | { success: true; data: T }
  | {
      success: false;
      error: string;
      code:
        | "UNAUTHENTICATED"
        | "UNAUTHORIZED"
        | "VALIDATION_ERROR"
        | "SERVER_ERROR"
        | "NOT FOUND";
    };

export const SignInWGgl = async () => {
  await signIn("google");
  toast.success("Signed in with Google successfully!");
};

export const SignInWGtb = async () => {
  await signIn("github");
  toast.success("Signed in with GitHub successfully!");
};

export const SignInWCr = async (credentials: TSignInObject) => {
  try {
    const success = await authRateLimiter();
    if (!success) {
      toast.error("Rate limit exceed!", {
        style: {
          width: "200px",
          height: "200px",
          borderRadius: "24px",
          background: "red",
          color: "white",
          fontSize: "19px",
          padding: "15px",
        },
        position: "bottom-right",
      });
      return;
    }
    await signIn("credentials", {
      email: credentials.email,
      password: credentials.password,
      redirect: false,
    });

    toast.success("Signed in with credentials successfully!");
    redirect("/myDashboard");
  } catch (err) {
    if (err instanceof Error && err.message.includes("NEXT_REDIRECT")) {
      throw err;
    }

    if (err instanceof AuthError) {
      switch (err.type) {
        case "CredentialsSignin":
          throw new Error("Invalid email or password.");
        default:
          throw new Error("Something went wrong with authentication.");
      }
    }

    console.error(err);
    toast.error("An unexpected error occurred during sign-in.");
    throw new Error("An unexpected error occurred.");
  }
};

export const handleCreateResume = async (title: string, userId: string) => {
  const session = await auth();

  if (!session) {
    throw new Error("NOT AUTHENTICATEED!");
  }

  const success = await createResumeRateLimiter();
  if (!success) {
    toast.error("Rate limit exceed!", {
      style: {
        width: "200px",
        height: "200px",
        borderRadius: "24px",
        background: "red",
        color: "white",
        fontSize: "19px",
        padding: "15px",
      },
      position: "bottom-right",
    });
    return;
  }
  const resume = await prisma.resume.create({
    data: {
      title: title,
      userId: userId,
    },
  });
  toast.success("Resume created successfully!");
  redirect(`/myDashboard/builder/${resume.id}`);
};
export const handleDeleteResume = async (resumeId: number) => {
  try {
    const session = await auth();

    if (!session) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHENTICATED!",
        code: "UNAUTHENTICATED",
      };
    }
    const userId = session.user?.id;

    const resume = await prisma.resume.findUnique({
      where: {
        id: resumeId,
      },
    });
    if (!resume) {
      return {
        success: false,
        error: `RESUME N${resumeId} IS NOT FOUND!`,
        code: "NOT FOUND",
      };
    }

    if (resume?.userId !== userId) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHORIZED!",
        code: "UNAUTHORIZED",
      };
    }

    const deletedResume = await prisma.resume.delete({
      where: { id: resumeId },
    });

    return {
      success: true,
      data: { resumeId: deletedResume.id },
    };
  } catch (err) {
    return {
      success: false,
      error: `${err}`,
      code: "SERVER ERROR",
    };
  }
};
export const handleUpdateResume = async (ResumeFromAi: TResume) => {
  try {
    const session = await auth();

    if (!session) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHENTICATED!",
        code: "UNAUTHENTICATED",
      };
    }
    const userId = session.user?.id;
    const { resumeId, ...personalWoRid } = ResumeFromAi.personalInfo;

    const resume = await prisma.resume.findUnique({
      where: {
        id: ResumeFromAi.id,
      },
    });
    if (!resume) {
      return {
        success: false,
        error: `RESUME N${ResumeFromAi.id} IS NOT FOUND!`,
        code: "NOT FOUND",
      };
    }

    if (resume?.userId !== userId) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHORIZED!",
        code: "UNAUTHORIZED",
      };
    }
    console.log(typeof ResumeFromAi.id, "ResumeFromAi.id");

    //editing the inputs so it fit the prisma validation!
    const experiences = ResumeFromAi.experiences.map(
      ({ id, resumeId, ...exp }) => exp,
    );
    const educations = ResumeFromAi.educations.map(
      ({ id, resumeId, ...exp }) => exp,
    );
    const projects = ResumeFromAi.projects.map(
      ({ id, resumeId, ...exp }) => exp,
    );

    const updatedresume = await prisma.resume.update({
      where: {
        id: Number(ResumeFromAi.id),
      },
      data: {
        professionalSummary: ResumeFromAi.professionalSummary,
        personalInfo: {
          upsert: {
            create: personalWoRid,
            update: personalWoRid,
          },
        },
        experiences: {
          deleteMany: {},
          create: experiences,
        },
        projects: {
          deleteMany: {},
          create: projects,
        },
        educations: {
          deleteMany: {},
          create: educations,
        },
        skills: {
          set: ResumeFromAi.skills,
        },
        languages: {
          set: ResumeFromAi.languages,
        },
        template: ResumeFromAi.template,
        title: ResumeFromAi.title,
        accentColor: {
          set: ResumeFromAi.accentColor,
        },
        isPublic: { set: ResumeFromAi.isPublic },
        isRemoved: { set: ResumeFromAi.isRemoved },
      },
    });

    return {
      success: true,
      data: { resumeId: updatedresume.id },
    };
  } catch (err) {
    return {
      success: false,
      error: `${err}`,
      code: "SERVER ERROR",
    };
  }
};

export const handleUpdateResumePrivacy = async (
  resumeId: number,
  isPublic: boolean,
) => {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHENTICATED!",
        code: "UNAUTHENTICATED",
      };
    }

    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
      select: { userId: true },
    });

    if (!resume) {
      return {
        success: false,
        error: `RESUME N${resumeId} IS NOT FOUND!`,
        code: "NOT FOUND",
      };
    }

    if (resume.userId !== userId) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHORIZED!",
        code: "UNAUTHORIZED",
      };
    }

    await prisma.resume.update({
      where: { id: resumeId },
      data: { isPublic },
    });

    return { success: true, data: { resumeId } };
  } catch (err) {
    return {
      success: false,
      error: `${err}`,
      code: "SERVER_ERROR",
    };
  }
};

export const handleUploadAiResume = async (ResumeFromAi: TResume) => {
  try {
    const session = await auth();

    if (!session) {
      return {
        success: false,
        error: "YOU ARE NOT AUTHENTICATED!",
        code: "UNAUTHENTICATED",
      };
    }
    const userId = session.user?.id;
    const personalInfo = ResumeFromAi.personalInfo;

    //editing the inputs so it fit the prisma validation!
    const experiences = ResumeFromAi.experiences;
    const educations = ResumeFromAi.educations;
    const projects = ResumeFromAi.projects;

    const updatedresume = await prisma.resume.create({
      data: {
        professionalSummary: ResumeFromAi.professionalSummary,
        personalInfo: {
          create: personalInfo,
        },
        experiences: {
          create: experiences,
        },
        projects: {
          create: projects,
        },
        educations: {
          create: educations,
        },
        skills: {
          set: ResumeFromAi.skills,
        },
        languages: {
          set: ResumeFromAi.languages,
        },
        template: ResumeFromAi.template,
        title: ResumeFromAi.title,
        accentColor: ResumeFromAi.accentColor,
        isPublic: ResumeFromAi.isPublic,
        isRemoved: ResumeFromAi.isRemoved,
        userId: session.user?.id as string,
      },
    });

    return {
      success: true,
      data: { resumeId: updatedresume.id },
    };
  } catch (err) {
    return {
      success: false,
      error: `${err}`,
      code: "SERVER ERROR",
    };
  }
};

const redis = await Redis.fromEnv();

export const authRateLimiter = async () => {
  const headerList = await headers();

  const ip = getClientIp(headerList) || "127.0.0.1";

  const authRateLimitter = new Ratelimit({
    redis: redis,
    prefix: "@upstash/authRateLimits",
    limiter: Ratelimit.slidingWindow(5, "30s"),
    analytics: true,
  });

  const { success } = await authRateLimitter.limit(ip);

  return success;
};
export const aiRateLimiter = async () => {
  const headerList = await headers();

  const ip = getClientIp(headerList) || "127.0.0.1";

  const aiRateLimitter = new Ratelimit({
    redis: redis,
    prefix: "@upstash/aiRateLimiter",
    limiter: Ratelimit.slidingWindow(6, "60s"),
    analytics: true,
  });

  const { success } = await aiRateLimitter.limit(ip);

  return success;
};
export const createResumeRateLimiter = async () => {
  const headerList = await headers();

  const ip = getClientIp(headerList) || "127.0.0.1";

  const createResumeRateLimitter = new Ratelimit({
    redis: redis,
    prefix: "@upstash/createResumeRateLimiter",
    limiter: Ratelimit.slidingWindow(6, "60s"),
    analytics: true,
  });

  const { success } = await createResumeRateLimitter.limit(ip);

  return success;
};

export const handleUploadResume = async (file: File) => {
  const formData = new FormData();

  formData.append("file", file);
  try {
    const res = await fetch("http://localhost:3000/api/extract-resume-data", {
      method: "POST",
      body: formData,
    });

    return;
  } catch (err) {
    console.log(err);
  }
};

// export const SignInWGgl = async  () =>(params: type) {}
// Worked as a backend engineer for nearly three years, resolving a wide range of challenges, earning multiple recognitions, and consistently refining skills in backend error resolution.
