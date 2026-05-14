"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, MessageCircle, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative bg-background/50">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to build something extraordinary? I'm currently available for freelance work and new opportunities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 space-y-6"
          >
            <Card className="bg-secondary/30 border-white/5 h-full">
              <CardContent className="p-8 flex flex-col justify-center h-full space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </div>
                    <span className="text-sm font-medium text-foreground/80">Available for work</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Get in touch</h3>
                  <p className="text-muted-foreground text-sm">
                    I typically respond within 2-4 hours during business days.
                  </p>
                </div>

                <div className="space-y-4">
                  <a href="mailto:ameerashfak90@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                    <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span>ameerashfak90@gmail.com</span>
                  </a>
                  <a href="https://wa.me/+918848470244?text=Hi, I saw your portfolio and would like to get in touch." target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                    <div className="p-3 bg-secondary rounded-lg group-hover:bg-green-500/20 group-hover:text-green-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <span>WhatsApp Me</span>
                  </a>
                  <a href="https://www.linkedin.com/in/ashfak-ameer2006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                    <div className="p-3 bg-secondary rounded-lg group-hover:bg-[#0A66C2]/20 group-hover:text-[#0A66C2] transition-colors">
                      <FaLinkedin className="w-5 h-5" />
                    </div>
                    <span>Ashfak Ameer</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-3"
          >
            <Card className="bg-secondary/30 border-border h-full">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Send a message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/80">Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-background/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/80">Email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-background/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Subject</label>
                    <input
                      type="text"
                      placeholder="Project Inquiry"
                      className="w-full bg-background/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full bg-background/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                    ></textarea>
                  </div>
                  <Button variant="default" size="lg" className="w-full group">
                    Send Message <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
