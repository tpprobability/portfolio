import { MotionConfig } from "framer-motion";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { ProgrammingProjects } from "./sections/ProgrammingProjects";
import { RadialScrollGallery } from "./components/ui/radial-scroll-gallery";
import { DesignGrid } from "./sections/DesignGrid";
import { TechStack } from "./sections/TechStack";
import { Links } from "./sections/Links";
import { Footer } from "./sections/Footer";
import { Navbar } from "./components/Navbar";

import { ThemeProvider } from "@/src/components/theme-provider";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="rasad-theme">
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper transition-colors duration-300">
          {/* Subtle Texture Overlay */}
          <div
            className="fixed inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.1]"
            style={{
              backgroundImage: "radial-gradient(var(--ink) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />

          <div className="relative z-10">
            <Navbar />
            <main>
              <Hero />
              <About />
              <ProgrammingProjects />
              <RadialScrollGallery />
              <DesignGrid />
              <TechStack />
              <Links />
            </main>
            <Footer />
          </div>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
