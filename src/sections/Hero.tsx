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

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <BackgroundPaths />
      
      {/* Theme Toggle Positioned Top Right */}
      <div className="absolute top-8 right-8 z-50">
        <ThemeToggle />
      </div>
      
      <div className="container max-w-5xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {["C++", "Python", "Web Development", "Graphic Design", "UI Design"].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-ink/5 text-ink border border-ink/10"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-ink mb-6">
            Rasad — <span className="font-serif italic">Developer & Graphic Designer</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Creating powerful software and visually engaging designs. Crafting digital products with a focus on performance and aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto group"
              onClick={() => scrollTo("projects")}
            >
              View Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => scrollTo("projects")}
            >
              <Github className="mr-2 w-5 h-5" />
              GitHub
            </Button>
            <Button 
              variant="ghost" 
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => scrollTo("contact")}
            >
              Contact
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}
