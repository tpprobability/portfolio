import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-24 px-6 bg-paper relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent" />
      
      <div className="container max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-zinc-400 mb-8">About Me</h2>
          <p className="text-2xl md:text-4xl font-medium text-ink leading-tight mb-8">
            I am a software engineer with a deep passion for graphic design. I bridge the gap between technical complexity and visual elegance.
          </p>
          <p className="text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            With years of experience in building creative and technical projects, I specialize in crafting high-performance web applications and stunning visual identities. My work is driven by curiosity and a relentless pursuit of perfection.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
