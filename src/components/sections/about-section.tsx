"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Terminal, BrainCircuit, Code2, Rocket } from "lucide-react";

export const AboutSection = () => {
  const highlights = [
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Full-Stack Development",
      desc: "Building scalable applications from the ground up using Django and React/Next.js.",
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-accent" />,
      title: "AI Integration",
      desc: "Integrating intelligent features and RAG systems into modern web platforms.",
    },
    {
      icon: <Terminal className="w-6 h-6 text-green-400" />,
      title: "Self-Taught",
      desc: "Balancing continuous learning with hands-on project building.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-orange-400" />,
      title: "Startup Mindset",
      desc: "Focused on problem-solving, efficiency, and delivering real value.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Story</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A self-taught developer navigating the intersection of web development and artificial intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                My journey began with a curiosity about how things work on the internet. As a student, I spent countless hours diving into tutorials, reading documentation, and writing code late into the night. What started as building simple static sites quickly evolved into full-stack engineering.
              </p>
              <p>
                Today, I focus on the synergy between robust backend architectures (like Django) and dynamic frontends (React/Next.js), while actively integrating <strong className="text-foreground">Artificial Intelligence</strong> to create smarter, more intuitive applications.
              </p>
              <p>
                Whether it's implementing RAG systems or building a highly concurrent backend, I approach every challenge with a startup mindset: build fast, iterate, and solve real problems.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <Card key={i} className="bg-secondary/50 border-border">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-background/50 w-fit rounded-lg inline-block">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
