import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter, Mail } from "lucide-react";
import { cn } from "@/src/lib/utils";

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com", color: "group-hover:text-ink group-hover:shadow-lg" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com", color: "group-hover:text-ink group-hover:shadow-lg" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "group-hover:text-ink group-hover:shadow-lg" },
];

export function Links() {
  return (
    <section id="contact" className="py-24 px-6 bg-paper">
      <div className="container max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-ink mb-12"
        >
          Let's Connect
        </motion.h2>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col items-center gap-3 text-zinc-400 transition-all"
            >
              <div className={cn(
                "p-6 rounded-2xl border border-ink/10 bg-ink/5 transition-all duration-300 group-hover:bg-ink group-hover:shadow-2xl group-hover:text-paper",
                link.color
              )}>
                <link.icon className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest group-hover:text-ink transition-colors">{link.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
