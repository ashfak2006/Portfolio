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
            A student, freelancer, and full-stack developer navigating the intersection of web engineering and artificial intelligence.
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
                Hi, I'm <strong className="text-foreground">Ashfak Ameer</strong>, a full-stack developer and freelancer based in Malappuram. Currently in my third year of pursuing a Bachelor of Computer Applications (BCA) at Calicut University, my journey began with a deep curiosity about web technologies, driving me to evolve from building simple static sites to full-stack engineering.
              </p>
              <p>
                As a student, I bridge the gap between academic learning and practical engineering. I focus on the synergy between robust backend architectures (like Django) and dynamic frontends (React/Next.js), while actively integrating <strong className="text-foreground">Artificial Intelligence</strong> to create smarter, more intuitive applications.
              </p>
              <p>
                Balancing my academic studies with freelance projects, I approach every technical challenge with a startup mindset. Whether it's implementing RAG systems or building highly concurrent backends, my goal remains constant: build fast, iterate, and deliver real-world value through efficient code.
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
