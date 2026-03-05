import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const designs = [
  {
    title: "Gaming Thumbnail",
    category: "YouTube Thumbnails",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Minimalist Poster",
    category: "Poster Designs",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Corporate Banner",
    category: "Branding Graphics",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Instagram Story Pack",
    category: "Social Media Designs",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Abstract Digital Art",
    category: "Digital Art",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Modern Logo Design",
    category: "Branding Graphics",
    image: "https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Tech Event Flyer",
    category: "Poster Designs",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Stream Overlay",
    category: "YouTube Thumbnails",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
  },
];

export function DesignGrid() {
  const [selectedDesign, setSelectedDesign] = useState<typeof designs[0] | null>(null);

  return (
    <section className="py-24 px-6 bg-paper">
      <div className="container max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-ink mb-4">Design Showcase</h2>
          <p className="text-zinc-600 max-w-xl">
            A comprehensive grid showcasing a wide range of graphic design work, from thumbnails to branding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {designs.map((design, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedDesign(design)}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 cursor-pointer shadow-sm hover:shadow-2xl transition-all"
            >
              <img
                src={design.image}
                alt={design.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 border border-transparent group-hover:border-ink/20 rounded-2xl">
                <p className="text-[10px] font-mono text-paper uppercase tracking-widest mb-1">
                  {design.category}
                </p>
                <h3 className="text-lg font-bold text-paper">{design.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDesign(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 md:p-10 backdrop-blur-sm"
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-6 right-6 text-paper/60 hover:text-paper transition-colors z-[110]"
              onClick={() => setSelectedDesign(null)}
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
                src={selectedDesign.image}
                alt={selectedDesign.title}
                className="w-full h-full object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 text-center">
                <p className="text-xs font-mono text-paper/50 uppercase tracking-[0.3em] mb-2">
                  {selectedDesign.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-paper tracking-tight">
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
