import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageOff, X } from "lucide-react";

const designs = [
  {
    title: "Gaming Thumbnail",
    category: "YouTube Thumbnails",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Minimalist Poster",
    category: "Poster Designs",
    image:
      "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Corporate Banner",
    category: "Branding Graphics",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Instagram Story Pack",
    category: "Social Media Designs",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Abstract Digital Art",
    category: "Digital Art",
    image:
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Modern Logo Design",
    category: "Branding Graphics",
    image:
      "https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Tech Event Flyer",
    category: "Poster Designs",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Stream Overlay",
    category: "YouTube Thumbnails",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
  },
];

function DesignFallbackCard({
  design,
  index,
  large = false,
}: {
  design: (typeof designs)[number];
  index: number;
  large?: boolean;
}) {
  return (
    <div
      className={
        large
          ? "w-full max-w-xl aspect-[4/3] rounded-2xl border border-white/20 bg-zinc-900 text-white p-8 sm:p-12 flex flex-col justify-between shadow-2xl"
          : "w-full h-full bg-ink/5 text-ink p-5 sm:p-6 flex flex-col justify-between"
      }
      style={{
        backgroundImage: large
          ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)"
          : "radial-gradient(rgba(128,128,128,0.16) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="flex items-center justify-between text-xs font-mono opacity-70">
        <span className="tabular-nums">0{index + 1}</span>
        <ImageOff className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="text-left">
        <p
          className={
            large
              ? "text-xs font-mono uppercase tracking-[0.25em] text-white/70 mb-2"
              : "text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1"
          }
        >
          {design.category}
        </p>
        <h3
          className={
            large
              ? "text-2xl sm:text-3xl font-bold text-white"
              : "text-lg font-bold text-ink"
          }
        >
          {design.title}
        </h3>
      </div>
    </div>
  );
}

export function DesignGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>(
    {}
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const markFailed = (index: number) => {
    setFailedIndices((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
  };

  const selectedDesign =
    selectedIndex !== null ? designs[selectedIndex] : null;

  return (
    <section id="design" className="py-16 sm:py-24 px-4 sm:px-6 bg-paper">
      <div className="container max-w-7xl mx-auto">
        <div className="mb-10 sm:mb-16">
          <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-bold text-ink mb-4 text-balance">
            Design Showcase
          </h2>
          <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed">
            A comprehensive grid showcasing a wide range of graphic design work, from thumbnails to branding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {designs.map((design, i) => {
            const isFailed = Boolean(failedIndices[i]);
            return (
              <motion.button
                type="button"
                key={design.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedIndex(i)}
                aria-label={`Open ${design.title} (${design.category}) preview`}
                className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 cursor-pointer shadow-sm hover:shadow-2xl transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {!isFailed ? (
                  <>
                    <img
                      src={design.image}
                      alt={design.title}
                      onError={() => markFailed(i)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 sm:p-6">
                      <p className="text-[11px] font-mono text-white/80 uppercase tracking-widest mb-1">
                        {design.category}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {design.title}
                      </h3>
                    </div>
                  </>
                ) : (
                  <DesignFallbackCard design={design} index={i} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedDesign && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedDesign.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 md:p-10 backdrop-blur-sm"
          >
            <motion.button
              type="button"
              aria-label="Close design preview"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setSelectedIndex(null)}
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
              {!failedIndices[selectedIndex] ? (
                <img
                  src={selectedDesign.image}
                  alt={selectedDesign.title}
                  onError={() => markFailed(selectedIndex)}
                  className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <DesignFallbackCard
                  design={selectedDesign}
                  index={selectedIndex}
                  large
                />
              )}
              <div className="mt-5 text-center px-2">
                <p className="text-xs font-mono text-white/70 uppercase tracking-[0.25em] mb-1.5">
                  {selectedDesign.category}
                </p>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {selectedDesign.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
