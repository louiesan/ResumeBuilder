import * as z from "zod";

export const SignInObject = z.object({
  email: z.email("Invalid Email"),
  password: z.string().min(6).max(20),
});

export const RegisterObject = z.object({
  email: z.email("Invalid Email!"),
  name: z.string("Invalid name!").min(3).max(20),
  password: z.string().min(6).max(20),
});

export const Personalinfo = z.object({
  resumeId: z.string().optional(),
  fullName: z.string().min(3),
  email: z.email("Invalid email!"),
  phone: z.string().min(4),
  location: z.string().min(3),
  linkedin: z.string().optional(),
  website: z.string().optional(),
  profession: z.string(),
  image: z.string().optional(),
});

export const experience = z.object({
  id: z.string().optional(),
  resumeId: z.string().optional(),
  company: z.string(),
  position: z.string(),
  description: z.string().min(10),
  startDate: z.string(),
  endDate: z.string().optional(),
  isCurrent: z.boolean().optional(),
});

export const education = z.object({
  id: z.string().optional(),
  resumeId: z.string().optional(),
  institution: z.string().min(3),
  degree: z.string().min(3),
  field: z.string().min(3),
  graduationDate: z.string(),
  gpa: z.string(),
});

export const project = z.object({
  id: z.string().optional(),
  resumeId: z.string().optional(),
  name: z.string().min(3),
  type: z.string().min(3),
  description: z.string().min(10),
});
export type experiencesType = z.infer<typeof experience>;
export type educationsType = z.infer<typeof education>;
export type projectsType = z.infer<typeof project>;

export type PersonalInfoType = z.infer<typeof Personalinfo>;

export type TSignInObject = z.infer<typeof SignInObject>;
export type TResume = {
  title: string;
  personalInfo: PersonalInfoType;
  experiences: experiencesType[];
  educations: educationsType[];
  projects: projectsType[];
  skills: string[];
  professionalSummary: string;
  languages: string[];
  template: string;
  isRemoved: boolean;
  accentColor: string;
  createdAt?: Date;
  updatedAt?: Date;
  isPublic: boolean;
  id?: number;
  userId?: string;
};
export type TSRegisterObject = z.infer<typeof RegisterObject>;
