import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MASUM | Full-Stack Developer",
  description:
    "Portfolio of MASUM, an aspiring full-stack developer building web and mobile apps with Next.js, TypeScript and Expo.",
  keywords: [
    "MASUM",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Expo",
    "MongoDB",
    "Prisma",
  ],
  openGraph: {
    title: "MASUM | Full-Stack Developer",
    description:
      "Explore MASUM's projects, toolkit, and full-stack development journey.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
