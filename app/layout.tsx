import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Harsith Chandrasekaran | Data Science, AI & ML Portfolio",
    template: "%s | Harsith Chandrasekaran",
  },
  description:
    "Final-year B.Tech CSE (Data Science & AI) student, aspiring Data Scientist, AI/ML builder, and Co-Founder & Head Consultant at Nexora Dev Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased font-sans bg-[#e9e9e9]`}
    >
      <body className="min-h-full flex flex-col text-zinc-900 bg-[#e9e9e9]">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
