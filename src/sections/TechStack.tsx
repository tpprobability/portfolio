import { motion } from "framer-motion";
import { 
  Code2, 
  Cpu, 
  Database, 
  Layout, 
  Server, 
  Smartphone, 
  Terminal, 
  Layers,
  Figma,
  Github,
  Chrome,
  Wind
} from "lucide-react";

const programmingLanguages = [
  { name: "C++", icon: Code2, color: "text-blue-500" },
  { name: "Python", icon: Terminal, color: "text-yellow-400" },
  { name: "JavaScript", icon: Code2, color: "text-yellow-300" },
  { name: "HTML", icon: Layout, color: "text-orange-500" },
  { name: "CSS", icon: Wind, color: "text-blue-400" },
];

const frameworks = [
  { name: "React", icon: Layout, color: "text-blue-400" },
  { name: "Next.js", icon: Layers, color: "text-white" },
  { name: "Node.js", icon: Server, color: "text-green-400" },
  { name: "Tailwind CSS", icon: Wind, color: "text-cyan-400" },
];

const tools = [
  { name: "VS Code", icon: Code2 },
  { name: "GitHub", icon: Github },
  { name: "Canva", icon: Layout },
  { name: "Photoshop", icon: Layers },
  { name: "Blender", icon: Cpu },
  { name: "Figma", icon: Figma },
  { name: "Google AI Studio", icon: Chrome },
];

export function TechStack() {
  return (
    <section className="py-24 px-6 bg-paper border-t border-ink/5">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-24">
          <div>
            <h2 className="text-3xl font-bold text-ink mb-12">Programming Languages</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {programmingLanguages.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-6 rounded-2xl border border-ink/5 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-ink/10 transition-all shadow-sm"
                >
                  <tech.icon className={`w-8 h-8 mb-3 ${tech.color} transition-transform group-hover:scale-110`} />
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-ink transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-ink mb-12">Frameworks & Technologies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {frameworks.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-6 rounded-2xl border border-ink/5 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-ink/10 transition-all shadow-sm"
                >
                  <tech.icon className={`w-8 h-8 mb-3 ${tech.color} transition-transform group-hover:scale-110`} />
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-ink transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-ink mb-12">Tools</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col items-center justify-center p-6 rounded-2xl border border-ink/5 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-ink/10 transition-all shadow-sm"
                >
                  <tool.icon className="w-6 h-6 mb-3 text-zinc-400 group-hover:text-ink transition-colors" />
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-ink transition-colors text-center">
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
