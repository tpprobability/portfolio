import { useEffect, useRef, type TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";

export interface ShowcaseItem {
  title: string;
  category: string;
  image: string;
  note?: string;
}

interface MediaLightboxProps {
  item: ShowcaseItem | null;
  index: number | null;
  totalCount?: number;
  aspect?: "square" | "video";
  failed?: boolean;
  onImageError?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}

export function MediaLightbox({
  item,
  index,
  totalCount,
  aspect = "square",
  failed = false,
  onImageError,
  onPrev,
  onNext,
  onClose,
}: MediaLightboxProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && onPrev) {
        onPrev();
      } else if (event.key === "ArrowRight" && onNext) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0 && onPrev) {
        onPrev();
      } else if (dx < 0 && onNext) {
        onNext();
      }
    } else if (dy > 80 && Math.abs(dy) > Math.abs(dx) * 1.5) {
      onClose();
    }
  };

  const hasNav = Boolean(onPrev && onNext && (totalCount ?? 0) > 1);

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
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 sm:p-8 md:p-10 backdrop-blur-sm"
        >
          <motion.button
            type="button"
            aria-label="Close image preview"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 sm:bg-transparent text-white/90 hover:text-white hover:bg-white/15 active:scale-95 transition-all z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.button>

          {hasNav && (
            <>
              <button
                type="button"
                aria-label="Previous visual work"
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev?.();
                }}
                className="hidden md:inline-flex absolute left-6 top-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next visual work"
                onClick={(e) => {
                  e.stopPropagation();
                  onNext?.();
                }}
                className="hidden md:inline-flex absolute right-6 top-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <motion.div
            key={item.image}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90dvh] flex flex-col items-center"
          >
            {!failed ? (
              <img
                src={item.image}
                alt={item.title}
                onError={onImageError}
                className="max-w-full max-h-[60dvh] sm:max-h-[72dvh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div
                className={`w-full max-w-xl ${
                  aspect === "video" ? "aspect-video" : "aspect-square"
                } rounded-2xl border border-white/20 bg-zinc-900 text-white p-6 sm:p-12 flex flex-col justify-between shadow-2xl`}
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
                  <h3 className="text-xl sm:text-3xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            )}

            <div className="mt-4 sm:mt-5 text-center px-2">
              <p className="text-[11px] sm:text-xs font-mono text-white/75 uppercase tracking-[0.2em] mb-1">
                {item.category}
                {item.note ? ` · ${item.note}` : ""}
              </p>
              <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight text-balance">
                {item.title}
              </h3>
            </div>

            {hasNav && (
              <div className="mt-4 flex md:hidden items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous visual work"
                  onClick={onPrev}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-mono text-white/75 tabular-nums min-w-[52px] text-center">
                  {(index ?? 0) + 1} / {totalCount}
                </span>
                <button
                  type="button"
                  aria-label="Next visual work"
                  onClick={onNext}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
