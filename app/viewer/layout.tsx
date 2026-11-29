import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Viewer | Ilon Resume Builder",
  description: "Make your resume with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full h-full min-h-screen flex flex-col relative bg-white">
      {children}
    </div>
  );
}
