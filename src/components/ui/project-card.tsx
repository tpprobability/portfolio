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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 p-5 sm:p-6 transition-all duration-200 hover:bg-ink hover:shadow-2xl active:scale-[0.99] flex flex-col justify-between",
        className
      )}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ink/5 blur-3xl transition-all group-hover:bg-paper/10 pointer-events-none" />

      <div className="relative z-10">
        <h3 className="text-lg sm:text-xl font-bold text-ink mb-2 group-hover:text-paper transition-colors">
          {title}
        </h3>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm mb-4 line-clamp-3 sm:line-clamp-2 group-hover:text-paper/85 transition-colors leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-5 sm:mb-6 text-xs font-mono text-zinc-600 dark:text-zinc-400 group-hover:text-paper/80 transition-colors">
          {tags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-2">
              <span>{tag}</span>
              {idx < tags.length - 1 && (
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} source code on GitHub`}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-ink group-hover:text-paper group-hover:hover:opacity-80 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50"
          >
            <Github className="w-5 h-5" />
          </a>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} live demo`}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-ink group-hover:text-paper group-hover:hover:opacity-80 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
