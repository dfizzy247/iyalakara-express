import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ìyálákàrà Express",
  description:
    "Premium, mobile-first ordering for traditional Nigerian breakfast: akara, bread, pap, kuli-kuli, beverages, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      {/*
        suppressHydrationWarning is scoped to this node only (it does not
        suppress mismatches in children). It's needed here because some
        browser extensions (e.g. ColorZilla) inject attributes like
        `cz-shortcut-listen` onto <body> before React hydrates, which is a
        real DOM difference but not a bug in this app's rendered output.
      */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
