"use client";
import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 overflow-hidden">
      <div className="z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Announcement Pill */}
          <a 
            href="#" 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/30 border border-border hover:bg-secondary/50 hover:border-foreground/20 transition-all duration-300 text-sm font-medium mb-8 group"
          >
            <span className="text-foreground/80 group-hover:text-foreground transition-colors">Hi, I'm Ashfak.</span>
            <svg fill="none" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-all group-hover:translate-x-0.5"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          </a>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/50 mb-6 leading-[1.1]">
             
            Building AI-Powered <br className="hidden md:block" />
            Digital Experiences
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-[600px] mx-auto mb-10 leading-relaxed tracking-tight font-medium"
        >
          AI-focused Full-Stack Developer specializing in Django, React, Next.js, and intelligent web systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a 
            href="#contact" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors duration-200"
          >
            <svg viewBox="0 0 76 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor"/></svg>
            connect with me
          </a>
          <a 
            href="#projects" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-background border border-border text-foreground font-medium hover:bg-secondary transition-colors duration-200"
          >
            projects
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center justify-center gap-6"
        >
          <SocialLink href="https://github.com/ashfak2006" icon={<FaGithub className="w-6 h-6" />} />
          <SocialLink href="https://www.linkedin.com/in/ashfak-ameer2006" icon={<FaLinkedin className="w-6 h-6" />} />
          <SocialLink href="mailto:ameerashfak90@gmail.com" icon={<Mail className="w-6 h-6" />} />
          <SocialLink href="https://wa.me/8848470244" icon={<MessageCircle className="w-6 h-6" />} />
        </motion.div>
      </div>
    </section>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-200"
  >
    {icon}
  </a>
);
