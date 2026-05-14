import { GridBackground } from "@/components/ui/grid-background";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { GithubStatsSection } from "@/components/sections/github-stats-section";
import { ServicesSection } from "@/components/sections/services-section";
import { BlogSection } from "@/components/sections/blog-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <GridBackground>
        <div className="w-full relative z-10 flex flex-col">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          {/* <GithubStatsSection /> */}
          <ServicesSection />
          <BlogSection />
          <ContactSection />
          <Footer />
        </div>
      </GridBackground>
    </main>
  );
}
