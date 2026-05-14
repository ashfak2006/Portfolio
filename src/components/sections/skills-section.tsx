"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
      color: "from-blue-500/20 to-cyan-500/20",
      border: "hover:border-blue-500/50",
    },
    {
      title: "Backend",
      skills: ["Django", "Django REST Framework","Flask","FastAPI", "JWT Authentication", "OAuth"],
      color: "from-emerald-500/20 to-teal-500/20",
      border: "hover:border-emerald-500/50",
    },
    {
      title: "AI & Emerging Tech",
      skills: ["RAG", "AI Chatbots", "NLP", "Vector Databases", "Multimodal AI"],
      color: "from-violet-500/20 to-fuchsia-500/20",
      border: "hover:border-violet-500/50",
    },
    {
      title: "Tools & DB",
      skills: ["Git", "GitHub", "PostgreSQL", "Docker", "VS Code","chromadb","Redis"],
      color: "from-orange-500/20 to-amber-500/20",
      border: "hover:border-orange-500/50",
    },
  ];

  return (
    <section id="skills" className="py-24 relative bg-background/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className={`h-full bg-secondary/30 backdrop-blur-sm border-border transition-colors duration-300 ${category.border}`}>
                <div className={`h-2 w-full bg-gradient-to-r ${category.color} rounded-t-xl`} />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-foreground">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-foreground/5 border border-foreground/10 text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
