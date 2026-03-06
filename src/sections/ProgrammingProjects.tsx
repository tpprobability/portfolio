import { motion } from "framer-motion";
import { ProjectCard } from "@/src/components/ui/project-card";

const projects = [
  {
    title: "Animated Map",
    description: "A AI tool for travel view",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    github: "https://github.com/tpprobability/animatedmap",
    demo: "https://example.com",
  },
  {
    title: "Terminal Games",
    description: "Games for the terminal",
    tags: ["python"],
    github: "https://github.com/tpprobability/Terminal-Arcade_.",
  },
  {
    title: "Animated Map",
    description: "A lightweight, GPU-accelerated rendering engine for web-based creative tools and visualizers.",
    tags: ["JavaScript", "WebGL", "HTML", "CSS"],
    github: "https://github.com/tpprobability/inkxyz",
    demo: "https://test-iota-flame-45.vercel.app/",
  },
  {
    title: "Happynewyear",
    description: "A tool to send new year wishes",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    github: "https://github.com/tpprobability/happynewyear",
    demo: "https://happynewyear-eight-lemon.vercel.app/",
  },
  {
    title: "Ralient",
    description: "A discord AI bot.",
    tags: ["Python"],
    github: "https://github.com/tpprobability/Ralient/tree/main",
  },
  {
    title: "root",
    description: "A discord AI bot.",
    tags: ["Python"],
    github: "https://github.com/tpprobability/root",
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
