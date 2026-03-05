import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { ProgrammingProjects } from "./sections/ProgrammingProjects";
import { RadialScrollGallery } from "./components/ui/radial-scroll-gallery";
import { DesignGrid } from "./sections/DesignGrid";
import { TechStack } from "./sections/TechStack";
import { Links } from "./sections/Links";
import { Footer } from "./sections/Footer";

import { ThemeProvider } from "@/src/components/theme-provider";
import { BackgroundPaths } from "@/src/components/ui/background-paths";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="rasad-theme">
      <main className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper transition-colors duration-300">
        {/* Global Background Animation */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <BackgroundPaths />
        </div>

        {/* Subtle Texture Overlay */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.1]" 
             style={{ backgroundImage: 'radial-gradient(var(--ink) 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
        
        <div className="relative z-10">
          <Hero />
          <About />
          <ProgrammingProjects />
          <RadialScrollGallery />
          <DesignGrid />
          <TechStack />
          <Links />
          <Footer />
        </div>
      </main>
    </ThemeProvider>
  );
}
