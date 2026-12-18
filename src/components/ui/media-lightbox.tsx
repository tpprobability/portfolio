import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImageOff, X } from "lucide-react";

export interface ShowcaseItem {
  title: string;
  category: string;
  image: string;
  note?: string;
}

interface MediaLightboxProps {
  item: ShowcaseItem | null;
  index: number | null;
  aspect?: "square" | "video";
  failed?: boolean;
  onImageError?: () => void;
  onClose: () => void;
}

export function MediaLightbox({
  item,
  index,
  aspect = "square",
  failed = false,
  onImageError,
  onClose,
}: MediaLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 md:p-10 backdrop-blur-sm"
        >
          <motion.button
            type="button"
            aria-label="Close image preview"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-7 h-7" />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
          >
            {!failed ? (
              <img
                src={item.image}
                alt={item.title}
                onError={onImageError}
                className="max-w-full max-h-[74vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div
                className={`w-full max-w-xl ${
                  aspect === "video" ? "aspect-video" : "aspect-square"
                } rounded-2xl border border-white/20 bg-zinc-900 text-white p-8 sm:p-12 flex flex-col justify-between shadow-2xl`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-white/70">
                  <span className="tabular-nums">
                    0{(index ?? 0) + 1}
                  </span>
                  <ImageOff className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-white/70 mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            )}

            <div className="mt-5 text-center px-2">
              <p className="text-xs font-mono text-white/70 uppercase tracking-[0.2em] mb-1.5">
                {item.category}
                {item.note ? ` · ${item.note}` : ""}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {item.title}
              </h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
