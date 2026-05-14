"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, GitCommit, GitPullRequest } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const GithubStatsSection = () => {
  return (
    <section className="py-24 relative bg-background/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Open Source <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Activity</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My contributions and statistics from GitHub.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard icon={<GitCommit />} label="Total Commits" value="1,200+" delay={0.1} />
          <StatCard icon={<Star />} label="Stars Earned" value="45" delay={0.2} />
          <StatCard icon={<GitPullRequest />} label="Pull Requests" value="30+" delay={0.3} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-secondary/30 border-border overflow-hidden">
            <CardContent className="p-8 flex flex-col items-center justify-center min-h-[250px] text-center">
              <FaGithub className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-medium mb-2 text-foreground">GitHub Contribution Graph</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
                Dynamic contribution data integration will be displayed here using the GitHub API.
              </p>
              {/* This is a placeholder for the actual GitHub calendar component like react-github-calendar */}
              <div className="w-full max-w-4xl h-32 bg-white/5 rounded border border-white/5 flex items-center justify-center">
                <span className="text-muted-foreground/50 text-xs">Contribution Graph Placeholder</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

const StatCard = ({ icon, label, value, delay }: { icon: React.ReactNode, label: string, value: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="bg-secondary/30 border-border h-full">
      <CardContent className="p-6 flex items-center gap-4">
        <div className="p-3 bg-primary/10 rounded-lg text-primary">
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <h4 className="text-2xl font-bold text-foreground">{value}</h4>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);
