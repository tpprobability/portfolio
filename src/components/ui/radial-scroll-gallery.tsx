import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/src/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface DesignProject {
  id: number;
  title: string;
  category: string;
  image: string;
}

const projects: DesignProject[] = [
  {
    id: 2,
    title: "Jet Engine Blueprint",
    category: "Technical Illustration",
    image: "https://i.ibb.co.com/TMCcWTKN/jet-engine.png",
  },
  {
    id: 3,
    title: "Bytes Creative Studio",
    category: "Branding & Identity",
    image: "https://i.ibb.co.com/Mxtb6mGz/bytes.png",
  },
  {
    id: 4,
    title: "Root% Design Studio",
    category: "Logo Design",
    image: "https://i.ibb.co.com/zWHsptgY/root.png",
  },
  {
    id: 5,
    title: "NYC Anywhere Studio",
    category: "Visual Identity",
    image: "https://i.ibb.co.com/Jw5xnWSm/nyc.png",
  },
  {
    id: 1,
    title: "Wesstjett Thumbnail",
    category: "Social Media Design",
    image: "https://i.ibb.co.com/XrG6RJhR/She-s.png",
  },
];

export function RadialScrollGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<DesignProject | null>(null);

  useEffect(() => {
    if (!containerRef.current || !galleryRef.current) return;

    const items = galleryRef.current.querySelectorAll(".gallery-item");
    const totalItems = items.length;
    const radius = window.innerWidth > 768 ? 400 : 250;

    gsap.set(items, {
      x: (i) => Math.cos((i / totalItems) * Math.PI * 2) * radius,
      y: (i) => Math.sin((i / totalItems) * Math.PI * 2) * radius,
      rotation: (i) => (i / totalItems) * 360 + 90,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    tl.to(galleryRef.current, {
      rotation: 360,
      ease: "none",
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-paper flex items-center justify-center"
    >
      <div className="absolute text-center z-10 pointer-events-none">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-ink mb-4">
          Graphic Design
        </h2>
        <p className="text-zinc-500 max-w-md mx-auto">
          A collection of visual experiences, branding, and digital art.
        </p>
      </div>

      <div ref={galleryRef} className="relative w-0 h-0">
        {projects.map((project, i) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="gallery-item absolute -translate-x-1/2 -translate-y-1/2 w-48 h-64 md:w-64 md:h-80 group cursor-pointer"
          >
            <div className="relative w-full h-full overflow-hidden rounded-2xl border border-ink/10 bg-white dark:bg-zinc-900 transition-transform duration-500 group-hover:scale-110 shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <p className="text-xs font-mono text-paper uppercase tracking-widest mb-1">
                  {project.category}
                </p>
                <h3 className="text-lg font-bold text-paper">{project.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 md:p-10 backdrop-blur-sm"
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-6 right-6 text-paper/60 hover:text-paper transition-colors z-[110]"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-8 h-8" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 text-center">
                <p className="text-xs font-mono text-paper/50 uppercase tracking-[0.3em] mb-2">
                  {selectedProject.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-paper tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
