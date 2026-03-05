import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  tags,
  github,
  demo,
  className,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-ink/5 bg-white dark:bg-zinc-900/50 p-6 transition-all hover:border-ink/20 hover:shadow-xl dark:hover:border-ink/20",
        className
      )}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ink/5 blur-3xl transition-all group-hover:bg-ink/10" />
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-ink mb-2 group-hover:text-zinc-700 transition-colors">
          {title}
        </h3>
        <p className="text-zinc-500 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-md bg-paper text-zinc-600 border border-ink/5"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-ink transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-ink transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
