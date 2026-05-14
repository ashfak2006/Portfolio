import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { PageLoader } from "@/components/ui/page-loader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ashfak Ameer | AI-Focused Full-Stack Developer",
  description: "Portfolio of Ashfak Ameer, a student, freelancer, and AI-focused full-stack developer from Malappuram, specializing in Django, React, Next.js, and intelligent web systems.",
  keywords: [
    "Ashfak Ameer", 
    "Full-Stack Developer", 
    "Malappuram", 
    "AI Integration", 
    "React", 
    "Next.js", 
    "Django", 
    "Freelance Developer", 
    "BCA Student", 
    "Calicut University"
  ],
  authors: [{ name: "Ashfak Ameer" }],
  creator: "Ashfak Ameer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourportfolio.com",
    title: "Ashfak Ameer | AI-Focused Full-Stack Developer",
    description: "Portfolio of Ashfak Ameer, a student, freelancer, and AI-focused full-stack developer from Malappuram.",
    siteName: "Ashfak Ameer Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashfak Ameer | AI-Focused Full-Stack Developer",
    description: "Portfolio of Ashfak Ameer, a student, freelancer, and AI-focused full-stack developer from Malappuram.",
    creator: "@ashfakameer", // Update this with your real twitter handle
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ashfak Ameer",
  "url": "https://yourportfolio.com", // Replace with your actual domain
  "jobTitle": "Full-Stack Developer & Freelancer",
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Calicut University"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Malappuram",
    "addressCountry": "India"
  },
  "knowsAbout": ["Full-Stack Development", "Artificial Intelligence", "Django", "React", "Next.js", "RAG Systems", "Web Engineering"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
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
