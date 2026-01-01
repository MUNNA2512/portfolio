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
  title: `${personalData.name} | Full Stack Developer`,
  description: `Portfolio of ${personalData.name}, a Full Stack Developer specializing in React, Next.js, and Node.js. View my projects and experience.`,
  keywords: ["Full Stack Developer", "React Developer", "Next.js", "Portfolio", "Web Development"],
  openGraph: {
    title: `${personalData.name} | Full Stack Developer`,
    description: "Building accessible, pixel-perfect, secure, and performant web applications.",
    type: "website",
    locale: "en_US",
    url: "https://example.com",
    siteName: `${personalData.name} Portfolio`,
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%233b82f6%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22m18 16 4-4-4-4%22/><path d=%22m6 8-4 4 4 4%22/><path d=%22m14.5 4-5 16%22/></svg>',
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { personalData } from "@/lib/data";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 transition-colors duration-300 selection:bg-purple-500/30`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
