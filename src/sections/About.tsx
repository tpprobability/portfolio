import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-paper relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent" />
      
      <div className="container max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xs sm:text-sm font-mono tracking-[0.25em] text-zinc-600 dark:text-zinc-400 mb-6 sm:mb-8">
            About
          </h2>
          <p className="text-[clamp(1.375rem,3.4vw,2.25rem)] font-medium text-ink leading-snug mb-6 sm:mb-8 text-balance">
            I split my time between writing software and designing clean logos and YouTube thumbnails.
          </p>
          <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            On the code side I work mostly with C++, Python, and React to build small practical tools and web apps. On the design side I focus on studio marks with tight geometry and gaming thumbnails built to read clearly at small sizes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
