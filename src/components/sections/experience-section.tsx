"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export const ExperienceSection = () => {
  const timeline = [
    {
      year: "2023",
      title: "The Beginning",
      role: "Self-Learner",
      description: "Started learning basic web development through YouTube tutorials.",
    },
    {
      year: "2024",
      title: "Backend Focus",
      role: "Backend Developer",
      description: "Dove deep into Python and Django, building robust and scalable backends.",
    },
    {
      year: "2025",
      title: "Full-Stack & AI",
      role: "Full-Stack AI Developer",
      description: "Mastered React/Next.js and started integrating AI models (RAG, OpenAI) into applications.",
    },
    {
      year: "Present",
      title: "Future Vision",
      role: "Founder / Lead",
      description: "Focusing on AI Agent/Chatbot development, advanced AI features, and startup building.",
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From curious student to full-stack developer.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-border/50 ml-4 md:ml-0 md:pl-0">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="mb-12 relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              
              <div className={`md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"}`}>
                <div className="md:hidden absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="p-6">
                    <span className="text-primary font-mono text-sm mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold mb-1 text-foreground">{item.title}</h3>
                    <h4 className="text-muted-foreground text-sm mb-4">{item.role}</h4>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
