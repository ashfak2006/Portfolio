"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Monitor, Zap } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "End-to-end web applications built with Next.js and Django, focusing on performance, scalability, and seamless user experience.",
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "AI Integration & Chatbots",
      description: "Implementing RAG architectures, custom LLMs, and intelligent WhatsApp/Web chatbots to automate workflows.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "MVP for Startups",
      description: "Rapid prototyping and MVP development for founders who need to validate their ideas fast without compromising code quality.",
    },
  ];

  return (
    <section id="services" className="py-24 relative bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What I <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Do</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Providing modern solutions for modern problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="bg-secondary/30 border-border h-full text-center hover:-translate-y-2 transition-transform duration-300">
                <CardContent className="p-8">
                  <div className="mx-auto w-16 h-16 bg-primary/10 text-primary flex items-center justify-center rounded-2xl mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
