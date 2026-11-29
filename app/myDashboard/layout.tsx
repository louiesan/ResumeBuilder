import type { Metadata } from "next";
import NavBar from "../components/myDashboard/NavBar";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Create and manage your resumes with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full h-full min-h-screen flex flex-col relative bg-white">
      <NavBar />
      {children}
    </div>
  );
}
