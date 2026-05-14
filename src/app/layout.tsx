import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { PageLoader } from "@/components/ui/page-loader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ashfak Ameer | AI-Focused Full-Stack Developer",
  description: "Portfolio of Ashfak Ameer, a self-taught AI-focused full-stack developer specializing in Django, React, Next.js, and intelligent web systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-background text-foreground transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
