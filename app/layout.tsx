import Link from "next/link";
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
  title: "Matt | Portfolio",
  description: "A personal portfolio showcasing projects and work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-bold text-black no-underline">
            Matt
          </Link>
          <nav className="flex items-center gap-5 text-sm" aria-label="Main navigation">
            <Link className="text-neutral-600 no-underline hover:text-black" href="/">
              Home
            </Link>
            <Link className="text-neutral-600 no-underline hover:text-black" href="/about">
              About
            </Link>
            <Link className="text-neutral-600 no-underline hover:text-black" href="/projects">
              Projects
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}