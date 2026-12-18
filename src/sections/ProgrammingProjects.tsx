import { motion } from "framer-motion";
import { ProjectCard } from "@/src/components/ui/project-card";

const projects = [
  {
    title: "FolderSort CLI",
    description:
      "Command-line tool that watches messy download folders and sorts files by extension, size, or date rules.",
    tags: ["C++", "Filesystem", "CLI"],
    github: "https://github.com",
  },
  {
    title: "ModGuard Discord Bot",
    description:
      "Lightweight Discord moderation and auto-role bot with slash commands and local SQLite audit logs.",
    tags: ["Python", "Discord.py", "SQLite"],
    github: "https://github.com",
  },
  {
    title: "BulkResize Web",
    description:
      "Client-side batch image resizer and WebP exporter for prepping 16:9 thumbnails without uploading files.",
    tags: ["TypeScript", "React", "Canvas API"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "PlainNotes",
    description:
      "Keyboard-first markdown scratchpad that stores notes in browser storage with instant title filtering.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "FrameLog Overlay",
    description:
      "Low-overhead frame-time monitor that logs 1% low FPS spikes to CSV during gameplay benchmarks.",
    tags: ["C++", "Win32", "CSV"],
    github: "https://github.com",
  },
  {
    title: "Dotfile Sync Script",
    description:
      "Shell and Python helper for backing up VS Code settings, shell aliases, and terminal themes across machines.",
    tags: ["Python", "Bash", "JSON"],
    github: "https://github.com",
  },
];

export function ProgrammingProjects() {
  return (
    <section id="projects" className="py-12 sm:py-24 px-4 sm:px-6 bg-paper">
      <div className="container max-w-6xl mx-auto">
        <div className="mb-8 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-ink mb-2.5 sm:mb-4 text-balance"
          >
            GitHub Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed"
          >
            Software utilities, bots, and web tools written in C++, Python, and TypeScript.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
