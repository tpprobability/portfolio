import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ImageOff, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface DesignProject {
  id: number;
  title: string;
  category: string;
  image: string;
}

const projects: DesignProject[] = [
  {
    id: 1,
    title: "Jet Engine Blueprint",
    category: "Technical Illustration",
    image: "/api/files/input_file_0.png",
  },
  {
    id: 2,
    title: "Bytes Creative Studio",
    category: "Branding & Identity",
    image: "/api/files/input_file_1.png",
  },
  {
    id: 3,
    title: "Root% Design Studio",
    category: "Logo Design",
    image: "/api/files/input_file_2.png",
  },
  {
    id: 4,
    title: "NYC Anywhere Studio",
    category: "Visual Identity",
    image: "/api/files/input_file_3.png",
  },
  {
    id: 5,
    title: "Wesstjett Thumbnail",
    category: "Social Media Design",
    image: "/api/files/input_file_4.png",
  },
];

function getOrbitalRadius(width: number): number {
  if (width < 480) return 128;
  if (width < 768) return 195;
  if (width < 1024) return 290;
  return 380;
}

function FallbackArtwork({
  project,
  index,
  large = false,
}: {
  project: DesignProject;
  index: number;
  large?: boolean;
}) {
  return (
    <div
      className={
        large
          ? "w-full max-w-xl aspect-[4/3] rounded-2xl border border-paper/20 bg-zinc-900 text-paper p-8 sm:p-12 flex flex-col justify-between shadow-2xl"
          : "w-full h-full bg-zinc-100 dark:bg-zinc-900 text-ink p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
      }
      style={{
        backgroundImage: large
          ? "radial-gradient(rgba(228,226,221,0.12) 1px, transparent 1px)"
          : "radial-gradient(rgba(128,128,128,0.18) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono tracking-widest opacity-70">
        <span className="tabular-nums">0{index + 1}</span>
        <ImageOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </div>

      <div className="text-left">
        <p
          className={
            large
              ? "text-xs font-mono uppercase tracking-[0.25em] text-paper/65 mb-2"
              : "text-[10px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 line-clamp-1"
          }
        >
          {project.category}
        </p>
        <h3
          className={
            large
              ? "text-2xl sm:text-3xl font-bold text-paper tracking-tight"
              : "text-sm sm:text-base font-bold text-ink leading-snug line-clamp-2"
          }
        >
          {project.title}
        </h3>
      </div>
    </div>
  );
}

export function RadialScrollGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<DesignProject | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !galleryRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ctx = gsap.context(() => {}, containerRef);

    const setupOrbit = () => {
      ctx.revert();
      ctx = gsap.context(() => {
        if (!galleryRef.current || !containerRef.current) return;
        const items = galleryRef.current.querySelectorAll(".gallery-item");
        const totalItems = items.length;
        const radius = getOrbitalRadius(window.innerWidth);

        gsap.set(items, {
          x: (i) => Math.cos((i / totalItems) * Math.PI * 2) * radius,
          y: (i) => Math.sin((i / totalItems) * Math.PI * 2) * radius,
          rotation: (i) => (i / totalItems) * 360 + 90,
        });

        if (!prefersReducedMotion) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=1800",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(galleryRef.current, {
            rotation: 360,
            ease: "none",
          });
        }
      }, containerRef);
    };

    setupOrbit();

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setupOrbit();
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  const markImageFailed = (id: number) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectedIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  return (
    <section
      aria-label="Featured graphic design orbit"
      ref={containerRef}
      className="relative min-h-[85vh] h-screen w-full overflow-hidden bg-paper flex items-center justify-center px-4"
    >
      <div className="relative z-10 text-center pointer-events-none max-w-xs sm:max-w-md px-4">
        <h2 className="text-[clamp(1.75rem,4.5vw,3.75rem)] font-bold tracking-tighter text-ink mb-2 sm:mb-4 text-balance">
          Graphic Design
        </h2>
        <p className="text-xs sm:text-base text-zinc-700 dark:text-zinc-300 mx-auto leading-relaxed">
          A collection of visual experiences, branding, and digital art.
        </p>
      </div>

      <div ref={galleryRef} className="absolute left-1/2 top-1/2 w-0 h-0">
        {projects.map((project, i) => {
          const isFailed = Boolean(failedImages[project.id]);
          return (
            <button
              type="button"
              key={project.id}
              onClick={() => setSelectedProject(project)}
              aria-label={`Preview ${project.title} (${project.category})`}
              className="gallery-item absolute -translate-x-1/2 -translate-y-1/2 w-28 h-40 sm:w-44 sm:h-60 lg:w-60 lg:h-76 group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-2xl"
            >
              <div className="relative w-full h-full overflow-hidden rounded-2xl border border-ink/15 bg-white dark:bg-zinc-900 transition-transform duration-300 group-hover:scale-105 shadow-lg">
                {!isFailed ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={() => markImageFailed(project.id)}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-5">
                      <p className="text-[9px] sm:text-xs font-mono text-white/80 uppercase tracking-widest mb-0.5 truncate">
                        {project.category}
                      </p>
                      <h3 className="text-xs sm:text-base font-bold text-white leading-tight line-clamp-2">
                        {project.title}
                      </h3>
                    </div>
                  </>
                ) : (
                  <FallbackArtwork project={project} index={i} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 md:p-10 backdrop-blur-sm"
          >
            <motion.button
              type="button"
              aria-label="Close design preview"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-7 h-7" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[88vh] flex flex-col items-center"
            >
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  onError={() => markImageFailed(selectedProject.id)}
                  className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <FallbackArtwork
                  project={selectedProject}
                  index={Math.max(0, selectedIndex)}
                  large
                />
              )}
              <div className="mt-5 text-center px-2">
                <p className="text-xs font-mono text-white/70 uppercase tracking-[0.25em] mb-1.5">
                  {selectedProject.category}
                </p>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
