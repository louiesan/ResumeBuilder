import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ilon Resume Builder",
  description: "Make your resume with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` h-full antialiased scroll-smooth`}>
      <body
        cz-shortcut-listen="true"
        className={`min-h-screen flex flex-col w-full relative ${outfit.className} ${outfit.style}`}
      >
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  );
}
