import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Ilon Resume Builder",
  description:
    "Make your resume with AI. Effortlessly generate tailored content, customize creative templates, and download a professional resume in minutes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
