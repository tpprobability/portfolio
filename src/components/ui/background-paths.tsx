import { motion } from "framer-motion";
import { cn } from "@/src/lib/utils";

export function BackgroundPaths({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
      <svg
        className="absolute h-full w-full opacity-[0.08]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 0, 0, 0)" />
            <stop offset="50%" stopColor="rgba(0, 0, 0, 1)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </linearGradient>
        </defs>
        {[...Array(6)].map((_, i) => (
          <motion.path
            key={i}
            d={`M -20 ${20 + i * 15} Q 50 ${10 + i * 20} 120 ${20 + i * 15}`}
            stroke="url(#path-gradient)"
            strokeWidth="0.2"
            fill="none"
            initial={{ pathLength: 0, pathOffset: 0 }}
            animate={{
              pathLength: [0.2, 0.5, 0.2],
              pathOffset: [0, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper/50 to-paper" />
    </div>
  );
}
