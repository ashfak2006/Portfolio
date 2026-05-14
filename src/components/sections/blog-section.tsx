"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar } from "lucide-react";

export const BlogSection = () => {
  const posts = [
    {
      title: "Building AI Apps as a Student",
      excerpt: "How I leveraged RAG and OpenAI to build my first intelligent web application.",
      date: "May 10, 2026",
      readTime: "5 min read",
    },
    {
      title: "Django  for MVP",
      excerpt: "Choosing the right stack for fast iteration and scalable architecture.",
      date: "April 22, 2026",
      readTime: "8 min read",
    },
  ];

  return (
    <section id="blog" className="py-24 relative bg-background/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Insights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thoughts on AI, development, and building products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="bg-secondary/30 border-border group cursor-pointer h-full">
                <CardContent className="p-8 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-muted-foreground mb-6">
                      {post.excerpt}
                    </p>
                  </div>
                  
                  <div className="flex items-center text-primary text-sm font-medium mt-auto group-hover:gap-2 transition-all">
                    Read Article <ArrowRight className="w-4 h-4 ml-1" />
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
