import { motion } from "framer-motion";
import { ProjectCard } from "@/src/components/ui/project-card";

const projects = [
  {
    title: "Aether AI Assistant",
    description: "A high-performance AI tool built with Python and C++ for local LLM inference and automation.",
    tags: ["C++", "Python", "PyTorch", "CUDA"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Cybercord Automation",
    description: "Advanced Discord automation bot with custom plugin support and real-time analytics dashboard.",
    tags: ["JavaScript", "Node.js", "Discord.js", "Redis"],
    github: "https://github.com",
  },
  {
    title: "Lumina Web Engine",
    description: "A lightweight, GPU-accelerated rendering engine for web-based creative tools and visualizers.",
    tags: ["JavaScript", "WebGL", "HTML", "CSS"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Void Scripting Utility",
    description: "A collection of automation scripts for streamlining developer operations and system tasks.",
    tags: ["Python", "Bash", "C++"],
    github: "https://github.com",
  },
  {
    title: "Prism Dashboard",
    description: "Modern web application for managing digital assets and design workflows with real-time sync.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Nexus Plugin System",
    description: "Extensible plugin architecture for cross-platform applications with high-performance hooks.",
    tags: ["C++", "JavaScript", "JSON"],
    github: "https://github.com",
  },
];

export function ProgrammingProjects() {
  return (
    <section id="projects" className="py-24 px-6 bg-paper">
      <div className="container max-w-6xl mx-auto">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-ink mb-4"
          >
            Programming Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 max-w-xl"
          >
            A selection of software engineering projects, ranging from AI tools to automation scripts and web applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
