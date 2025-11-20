import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  index: number;
}

export function ProjectCard({ title, description, tags, link, github, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors overflow-hidden group">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <div className="flex gap-2">
              {github && (
                <a href={github} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github size={18} />
                </a>
              )}
              {link && (
                <a href={link} className="text-muted-foreground hover:text-foreground transition-colors">
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
          <CardDescription className="text-base mt-2">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10 text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
