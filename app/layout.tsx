import { Anton } from "next/font/google";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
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

const manrope = Inter({ subsets: ["latin"] });

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

export const metadata: Metadata = {
  openGraph: { siteName: "ZAPP Digital", type: "website" },
  title: "ZAPP Digital | Website Development & Digital Marketing in Virar",
  description: "ZAPP Digital helps businesses grow through website development, creative design, digital marketing and technology solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><div className={manrope.className + " " + anton.variable}><Suspense><Nav /></Suspense>{children}<Footer /></div></body>
    </html>
  );
}


