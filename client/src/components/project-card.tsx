import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  index: number;
  link?: string;
}

export function ProjectCard({ title, description, category, index, link }: ProjectCardProps) {
  const CardContent = (
    <Card className="group bg-transparent border-none shadow-none hover:bg-white/[0.02] transition-colors duration-500 rounded-none border-t border-white/10 py-8 h-full">
      <CardHeader className="px-4 py-0 space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className="text-xs font-sans uppercase tracking-widest text-muted-foreground/60 mb-2">
              {category}
            </p>
            <CardTitle className="text-3xl font-serif font-light group-hover:text-primary transition-colors duration-300">
              {title}
            </CardTitle>
          </div>
          <ArrowUpRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-primary" />
        </div>
        <CardDescription className="text-muted-foreground font-sans text-lg leading-relaxed max-w-2xl">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
    >
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="block h-full">
          {CardContent}
        </a>
      ) : (
        CardContent
      )}
    </motion.div>
  );
}
