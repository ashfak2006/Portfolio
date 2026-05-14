"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const ProjectsSection = () => {
  const projects = [
    {
      title: "AI Study App",
      description: "AI-powered educational platform using RAG architecture for intelligent document understanding and personalized learning assistance.",
      techStack: ["React", "Django", "Python", "RAG", "Tailwind CSS"],
      github: "https://github.com/ashfak2006/Lms_Api_Django",
      live: "#",
      features: ["Document Understanding", "Personalized Assistance", "Modern Dashboard UI"],
    },
    {
      title: "Ecommerce Platform",
      description: "Robust e-commerce solution with secure authentication, advanced user onboarding, and a role-based dashboard for easy management.",
      techStack: ["Django", "PostgreSQL","templates"],
      github: "https://github.com/ashfak2006/django-railway",
      live: "#",
      features: ["discount Coupens","cart","admin dashboard","order management","user management"],
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of my best work, blending AI with modern web technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="h-full bg-secondary/30 border-border group flex flex-col">
                {/* Mockup Image Placeholder */}
                <div className="h-48 w-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-xl flex items-center justify-center border-b border-border relative overflow-hidden">
                  <div className="absolute inset-0 bg-background/40 group-hover:bg-background/10 transition-colors duration-500" />
                  <span className="text-foreground/50 font-mono text-sm tracking-widest relative z-10 group-hover:scale-110 transition-transform duration-500">
                    PROJECT PREVIEW
                  </span>
                </div>
                
                <CardContent className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground/80 mb-2 uppercase tracking-wider">Features</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {project.features.map((feature, j) => (
                        <li key={j}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech, j) => (
                      <span key={j} className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <Button variant="outline" size="sm" className="glass hover:bg-foreground/10" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <FaGithub className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      {/* <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a> */}
                    </Button>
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
