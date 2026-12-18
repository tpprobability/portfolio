import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/button";
import { BackgroundPaths } from "@/src/components/ui/background-paths";
import { Github, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/src/components/ui/theme-toggle";

export function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const disciplines = [
    "C++",
    "Python",
    "Web Development",
    "Graphic Design",
    "Thumbnails",
  ];

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-3.5rem)] flex flex-col items-center justify-center px-4 sm:px-6 pt-8 pb-10 sm:pt-20 sm:pb-16 overflow-hidden"
    >
      <BackgroundPaths />

      {/* Desktop Theme Toggle (Mobile places toggle inside sticky top header) */}
      <div className="hidden md:block absolute top-6 right-8 z-30">
        <ThemeToggle />
      </div>

      <div className="container max-w-5xl mx-auto text-center z-10 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-mono tracking-wider text-zinc-700 dark:text-zinc-300 mb-5 sm:mb-8">
            {disciplines.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap">
                <span>{tag}</span>
                {i < disciplines.length - 1 && (
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-500">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <h1 className="text-[clamp(2.125rem,6vw,5.25rem)] leading-[1.06] font-bold tracking-tighter text-ink mb-5 sm:mb-6 text-balance">
            Rasad{" "}
            <span className="block font-serif italic mt-1">
              Software Developer &amp; Designer
            </span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto mb-7 sm:mb-10 leading-relaxed">
            I build desktop and web utilities in C++, Python, and TypeScript, alongside minimalist brand marks and YouTube thumbnails.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto min-h-[46px] group cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => scrollTo("projects")}
            >
              GitHub Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-h-[46px] cursor-pointer active:scale-[0.98] transition-transform"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 w-5 h-5" />
                GitHub
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto min-h-[46px] cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => scrollTo("design")}
            >
              Graphics &amp; Thumbnails
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="relative z-10 mt-8 sm:mt-16 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] sm:text-xs font-mono tracking-[0.18em] text-zinc-600 dark:text-zinc-400">
          Scroll to explore
        </span>
        <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-ink/40 to-transparent" />
      </motion.div>
    </section>
  );
}
