import { motion } from "framer-motion";
import { Github, Mail } from "lucide-react";
import { cn } from "@/src/lib/utils";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com",
    color: "group-hover:text-paper group-hover:shadow-lg",
  },
  {
    name: "Gmail",
    icon: Mail,
    href: "mailto:rasad@gmail.com",
    color: "group-hover:text-paper group-hover:shadow-lg",
  },
];

export function Links() {
  return (
    <section id="contact" className="py-12 sm:py-24 px-4 sm:px-6 bg-paper">
      <div className="container max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-ink mb-8 sm:mb-12 text-balance"
        >
          Let's Connect
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-12">
          {socialLinks.map((link, i) => {
            const isMailto = link.href.startsWith("mailto:");
            return (
              <motion.a
                key={link.name}
                href={link.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col items-center gap-3 text-zinc-700 dark:text-zinc-300 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 rounded-2xl p-1"
              >
                <div
                  className={cn(
                    "p-5 sm:p-6 rounded-2xl border border-ink/10 bg-ink/5 text-ink transition-all duration-300 group-hover:bg-ink group-hover:shadow-2xl",
                    link.color
                  )}
                >
                  <link.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest group-hover:text-ink transition-colors">
                  {link.name}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
