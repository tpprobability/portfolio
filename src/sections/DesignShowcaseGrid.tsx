import { motion } from "framer-motion";
import { cn } from "@/src/lib/utils";

const designWorks = [
  {
    title: "Gaming Banner",
    category: "YouTube Thumbnails",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Minimalist Poster",
    category: "Poster Designs",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Tech Branding",
    category: "Branding Graphics",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Instagram Layout",
    category: "Social Media Designs",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Cyber Artwork",
    category: "Digital Art",
    image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Stream Overlay",
    category: "YouTube Thumbnails",
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Music Poster",
    category: "Poster Designs",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Vector Logo",
    category: "Branding Graphics",
    image: "https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5c?q=80&w=800&auto=format&fit=crop",
  },
];

export function DesignShowcaseGrid() {
  return (
    <section className="py-24 px-6 bg-[#050505]">
      <div className="container max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Design Showcase
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-xl"
          >
            A comprehensive grid of my graphic design work, including banners, social media assets, and digital illustrations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {designWorks.map((work, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 cursor-pointer"
            >
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest mb-1">
                  {work.category}
                </p>
                <h3 className="text-lg font-bold text-white">{work.title}</h3>
                <div className="mt-4 w-full h-px bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </div>
              <div className="absolute inset-0 border border-white/0 group-hover:border-blue-500/30 transition-colors pointer-events-none rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
