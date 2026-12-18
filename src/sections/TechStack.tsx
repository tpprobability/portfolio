import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Terminal,
  Layers,
  Figma,
  Github,
  Chrome,
  Wind,
  Zap,
} from "lucide-react";

const programmingLanguages = [
  { name: "C++", icon: Code2, color: "text-blue-600 dark:text-blue-400" },
  { name: "Python", icon: Terminal, color: "text-amber-600 dark:text-yellow-400" },
  { name: "JavaScript", icon: Code2, color: "text-amber-700 dark:text-yellow-300" },
  { name: "HTML", icon: Layout, color: "text-orange-600 dark:text-orange-400" },
  { name: "CSS", icon: Wind, color: "text-sky-600 dark:text-blue-400" },
];

const frameworks = [
  { name: "React", icon: Layout, color: "text-sky-600 dark:text-blue-400" },
  { name: "Next.js", icon: Layers, color: "text-ink" },
  { name: "Node.js", icon: Server, color: "text-emerald-600 dark:text-green-400" },
  { name: "Tailwind CSS", icon: Wind, color: "text-cyan-600 dark:text-cyan-400" },
];

const tools = [
  { name: "VS Code", icon: Code2 },
  { name: "GitHub", icon: Github },
  { name: "Canva", icon: Layout },
  { name: "Photoshop", icon: Layers },
  { name: "Antigravity", icon: Zap },
  { name: "Figma", icon: Figma },
  { name: "Google AI Studio", icon: Chrome },
];

export function TechStack() {
  return (
    <section id="stack" className="py-16 sm:py-24 px-4 sm:px-6 bg-paper border-t border-ink/5">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-16 sm:space-y-24">
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-bold text-ink mb-8 sm:mb-12 text-balance">
              Programming Languages
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {programmingLanguages.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl border border-ink/10 bg-ink/5 hover:bg-ink hover:shadow-2xl transition-all"
                >
                  <tech.icon
                    className={`w-8 h-8 mb-3 ${tech.color} transition-transform group-hover:scale-110 group-hover:text-paper`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-paper transition-colors text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-bold text-ink mb-8 sm:mb-12 text-balance">
              Frameworks &amp; Technologies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {frameworks.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl border border-ink/10 bg-ink/5 hover:bg-ink hover:shadow-2xl transition-all"
                >
                  <tech.icon
                    className={`w-8 h-8 mb-3 ${tech.color} transition-transform group-hover:scale-110 group-hover:text-paper`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-paper transition-colors text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-bold text-ink mb-8 sm:mb-12 text-balance">
              Tools
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl border border-ink/10 bg-ink/5 hover:bg-ink hover:shadow-2xl transition-all"
                >
                  <tool.icon
                    className="w-6 h-6 mb-3 text-zinc-700 dark:text-zinc-300 group-hover:text-paper transition-colors"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-paper transition-colors text-center">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
