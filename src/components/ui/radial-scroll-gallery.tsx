import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  LayoutGrid,
  Orbit,
} from "lucide-react";
import {
  MediaLightbox,
  type ShowcaseItem,
} from "@/src/components/ui/media-lightbox";

gsap.registerPlugin(ScrollTrigger);

type CategoryFilter = "all" | "graphics" | "thumbnails";
type ViewMode = "orbit" | "grid";

interface VisualWork extends ShowcaseItem {
  id: string;
  kind: "graphics" | "thumbnails";
  aspect: "square" | "video";
}

const visualWorks: VisualWork[] = [
  {
    id: "maq",
    title: "maq.",
    category: "Brand Identity",
    note: "Fashion Store",
    kind: "graphics",
    aspect: "square",
    image: "/assets/aistudio/maq._3aca603c.png",
  },
  {
    id: "ronaldo",
    title: "He, Returned? (Cristiano Ronaldo)",
    category: "Football Thumbnail",
    note: "16:9",
    kind: "thumbnails",
    aspect: "video",
    image: "/assets/aistudio/Cristiano_Ronaldo_87d08a41.png",
  },
  {
    id: "root",
    title: "root%",
    category: "Studio Identity",
    note: "Design Studio",
    kind: "graphics",
    aspect: "square",
    image: "/assets/aistudio/root_f40e8382.png",
  },
  {
    id: "chamber-jett",
    title: "Chamber: Nice Cheats Jett",
    category: "Valorant Thumbnail",
    note: "16:9",
    kind: "thumbnails",
    aspect: "video",
    image: "/assets/aistudio/afHFqS2_16364226.jpg",
  },
  {
    id: "circle",
    title: "circle art studio",
    category: "Visual Mark",
    note: "Art Studio",
    kind: "graphics",
    aspect: "square",
    image: "/assets/aistudio/circle_328dee99.png",
  },
  {
    id: "sage-kunai",
    title: "Sage: Your Aim Is Crazy!",
    category: "Valorant Thumbnail",
    note: "16:9",
    kind: "thumbnails",
    aspect: "video",
    image: "/assets/aistudio/vV5FQyH_de60f76f.png",
  },
  {
    id: "clove-breeze",
    title: "Clove & Sheriff on Breeze",
    category: "Valorant Thumbnail",
    note: "16:9",
    kind: "thumbnails",
    aspect: "video",
    image: "/assets/aistudio/UHWGktO_20743c69.jpg",
  },
];

interface OrbitMetrics {
  radius: number;
  cardW: number;
  cardH: number;
}

function computeOrbitMetrics(width: number, height: number): OrbitMetrics {
  let cardW = 232;
  let cardH = 172;
  if (width < 380) {
    cardW = 100;
    cardH = 76;
  } else if (width < 640) {
    cardW = 118;
    cardH = 88;
  } else if (width < 768) {
    cardW = 152;
    cardH = 114;
  } else if (width < 1024) {
    cardW = 194;
    cardH = 144;
  }

  const padding = width < 640 ? 12 : 16;
  const minRadius = width < 380 ? 84 : 96;
  const halfDiag = Math.hypot(cardW, cardH) / 2;
  const maxRx = width / 2 - halfDiag - padding;
  const maxRy = height / 2 - halfDiag - padding;
  const radius = Math.max(minRadius, Math.min(maxRx, maxRy, 455));

  return {
    radius: Math.round(radius),
    cardW,
    cardH,
  };
}

export function RadialScrollGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  const userRotationRef = useRef(0);
  const pointerStartRef = useRef<{ x: number; startRot: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("orbit");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [orbitMetrics, setOrbitMetrics] = useState<OrbitMetrics>({
    radius: 330,
    cardW: 232,
    cardH: 172,
  });

  const filteredWorks = useMemo(() => {
    if (filter === "all") return visualWorks;
    return visualWorks.filter((item) => item.kind === filter);
  }, [filter]);

  const graphicsList = useMemo(
    () => visualWorks.filter((item) => item.kind === "graphics"),
    []
  );
  const thumbnailsList = useMemo(
    () => visualWorks.filter((item) => item.kind === "thumbnails"),
    []
  );

  // Sync mobile breakpoint for scroll-pinning vs touch-drag mode
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = () => setIsMobile(mq.matches);
    handleChange();
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Measure live stage dimensions in Orbit mode so cards never clip on short laptops or narrow phones
  useEffect(() => {
    if (viewMode !== "orbit" || !stageRef.current) return;

    const updateMetrics = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const next = computeOrbitMetrics(rect.width, rect.height);
      setOrbitMetrics((prev) =>
        Math.abs(prev.radius - next.radius) <= 2 &&
        prev.cardW === next.cardW &&
        prev.cardH === next.cardH
          ? prev
          : next
      );
    };

    updateMetrics();

    const observer = new ResizeObserver(updateMetrics);
    observer.observe(stageRef.current);
    window.addEventListener("resize", updateMetrics);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [viewMode, isMobile]);

  // GSAP scroll-driven rotation: pinned on desktop/tablet (>= 768px), non-pinned gentle scrub on mobile
  useEffect(() => {
    if (viewMode !== "orbit") {
      ScrollTrigger.refresh();
      return;
    }
    if (!containerRef.current || !galleryRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!galleryRef.current || !containerRef.current) return;
      const items = galleryRef.current.querySelectorAll(".gallery-item");
      const totalItems = items.length;
      if (totalItems === 0) return;

      const { radius } = orbitMetrics;

      gsap.set(galleryRef.current, { rotation: 0 });
      gsap.set(items, {
        x: (i) => Math.cos((i / totalItems) * Math.PI * 2) * radius,
        y: (i) => Math.sin((i / totalItems) * Math.PI * 2) * radius,
        rotation: (i) => (i / totalItems) * 360 + 90,
      });

      if (!prefersReducedMotion) {
        if (isMobile) {
          gsap.to(galleryRef.current, {
            rotation: 120,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
        } else {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "center center",
              end: "+=1600",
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
      }
    }, containerRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [viewMode, filter, isMobile, orbitMetrics.radius, orbitMetrics.cardW, orbitMetrics.cardH]);

  const applyUserRotation = (nextDeg: number, animate = true) => {
    userRotationRef.current = nextDeg;
    if (!spinRef.current) return;
    if (animate) {
      gsap.to(spinRef.current, {
        rotation: nextDeg,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    } else {
      gsap.set(spinRef.current, { rotation: nextDeg });
    }
  };

  const stepOrbit = (direction: -1 | 1) => {
    const stepDeg = 360 / Math.max(filteredWorks.length, 1);
    applyUserRotation(userRotationRef.current + direction * stepDeg, true);
  };

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (viewMode !== "orbit") return;
    pointerStartRef.current = {
      x: e.clientX,
      startRot: userRotationRef.current,
      moved: false,
    };
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    if (Math.abs(dx) > 6) {
      pointerStartRef.current.moved = true;
    }
    if (pointerStartRef.current.moved) {
      applyUserRotation(pointerStartRef.current.startRot + dx * 0.45, false);
    }
  };

  const handleStagePointerUp = () => {
    if (pointerStartRef.current?.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);
    }
    pointerStartRef.current = null;
  };

  const markFailed = (id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectedIndex = selectedId
    ? filteredWorks.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedItem = selectedIndex >= 0 ? filteredWorks[selectedIndex] : null;

  const handleLightboxPrev = () => {
    if (filteredWorks.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredWorks.length) % filteredWorks.length;
    setSelectedId(filteredWorks[prevIdx].id);
  };

  const handleLightboxNext = () => {
    if (filteredWorks.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredWorks.length;
    setSelectedId(filteredWorks[nextIdx].id);
  };

  const filterTabs: { id: CategoryFilter; label: string; shortLabel: string; count: number }[] = [
    { id: "all", label: "All", shortLabel: "All", count: 7 },
    { id: "graphics", label: "Graphic Design", shortLabel: "Graphics", count: 3 },
    { id: "thumbnails", label: "Thumbnails", shortLabel: "Thumbnails", count: 4 },
  ];

  const outerRingDiameter = orbitMetrics.radius * 2;
  const innerRingDiameter = Math.round(orbitMetrics.radius * 1.38);

  return (
    <section
      id="design"
      aria-label="Graphic design and thumbnail showcase"
      ref={containerRef}
      className={
        viewMode === "orbit"
          ? "relative py-12 md:py-0 md:min-h-[860px] lg:min-h-[1120px] w-full overflow-hidden bg-paper border-t border-ink/5 md:pt-20 flex flex-col"
          : "relative py-12 sm:py-24 px-4 sm:px-6 bg-paper border-t border-ink/5"
      }
    >
      {/* Top Header & Interactive Mode Controls */}
      <div
        className={
          viewMode === "orbit"
            ? "relative z-30 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0"
            : "container max-w-6xl mx-auto mb-8 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6"
        }
      >
        {/* Heading above the ring on mobile Orbit mode so cards never collide with center text; always shown in Grid mode */}
        <div className={viewMode === "orbit" ? "sm:hidden mb-1" : ""}>
          <h2 className="text-[clamp(1.625rem,4vw,3rem)] font-bold text-ink mb-1.5 sm:mb-3 text-balance">
            Graphic &amp; Thumbnail Design
          </h2>
          <p className="text-sm sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed">
            {viewMode === "orbit"
              ? "Drag the wheel, tap arrows, or switch to Grid anytime."
              : "Studio brand marks and 16:9 gaming thumbnails. Switch between Orbit and Grid views anytime."}
          </p>
        </div>

        <div
          className={
            viewMode === "orbit"
              ? "w-full flex flex-wrap items-center justify-between gap-2.5 sm:gap-3"
              : "flex flex-wrap items-center gap-2.5 sm:gap-3"
          }
        >
          {/* Category Filter Control */}
          <div
            role="group"
            aria-label="Filter visual work by category"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-ink/5 border border-ink/10 overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] sm:min-h-[36px] px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 ${
                    isActive
                      ? "bg-ink text-paper shadow-xs"
                      : "text-zinc-700 dark:text-zinc-300 hover:text-ink hover:bg-ink/10"
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>{" "}
                  <span className="font-mono opacity-70 tabular-nums">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Orbit vs Grid Mode Switcher */}
          <div
            role="group"
            aria-label="Switch showcase layout"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-ink/5 border border-ink/10 shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              aria-pressed={viewMode === "orbit"}
              className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 ${
                viewMode === "orbit"
                  ? "bg-ink text-paper shadow-xs"
                  : "text-zinc-700 dark:text-zinc-300 hover:text-ink hover:bg-ink/10"
              }`}
            >
              <Orbit className="w-3.5 h-3.5" aria-hidden="true" />
              Orbit
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 ${
                viewMode === "grid"
                  ? "bg-ink text-paper shadow-xs"
                  : "text-zinc-700 dark:text-zinc-300 hover:text-ink hover:bg-ink/10"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Mode 1: Dynamic Viewport-Fitted Orbit (Touch-drag on mobile, pinned scroll on desktop) */}
      {viewMode === "orbit" ? (
        <>
          <div
            ref={stageRef}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            className="relative h-[370px] sm:h-auto sm:flex-1 sm:min-h-[620px] md:min-h-[760px] lg:min-h-[1000px] w-full overflow-hidden flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            {/* Synchronized Concentric Orbital Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div
                className="rounded-full border border-ink/10 transition-[width,height] duration-200"
                style={{
                  width: `${outerRingDiameter}px`,
                  height: `${outerRingDiameter}px`,
                }}
              />
              <div
                className="absolute rounded-full border border-dashed border-ink/15 transition-[width,height] duration-200"
                style={{
                  width: `${innerRingDiameter}px`,
                  height: `${innerRingDiameter}px`,
                }}
              />
            </div>

            {/* Mobile compact center counter (fits comfortably inside ring hole without touching cards) */}
            <div className="sm:hidden relative z-10 text-center pointer-events-none px-2">
              <p className="text-[11px] font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                {filteredWorks.length} works
              </p>
              <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                Tap to view
              </p>
            </div>

            {/* Tablet / Desktop Central Focal Copy */}
            <div className="hidden sm:block relative z-10 text-center pointer-events-none max-w-[210px] px-2">
              <p className="text-xs font-mono tracking-[0.2em] text-zinc-600 dark:text-zinc-400 uppercase mb-1.5">
                {filter === "all"
                  ? "Visual Work"
                  : filter === "graphics"
                  ? "Graphic Design"
                  : "Thumbnail Design"}
              </p>
              <h2 className="text-[clamp(1.25rem,2.8vw,2.125rem)] font-bold tracking-tight text-ink mb-1.5 leading-tight text-balance">
                {filter === "all"
                  ? "Graphics & Thumbnails"
                  : filter === "graphics"
                  ? "Brand Marks"
                  : "16:9 Thumbnails"}
              </h2>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Scroll or drag to rotate. Click any piece.
              </p>
            </div>

            {/* Orbiting Cards */}
            <div ref={galleryRef} className="absolute left-1/2 top-1/2 w-0 h-0 z-20">
              <div ref={spinRef} className="w-0 h-0">
                {filteredWorks.map((item, i) => {
                  const isFailed = Boolean(failedIds[item.id]);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        if (suppressClickRef.current) return;
                        setSelectedId(item.id);
                      }}
                      aria-label={`Preview ${item.title} (${item.category})`}
                      style={{
                        width: `${orbitMetrics.cardW}px`,
                        height: `${orbitMetrics.cardH}px`,
                      }}
                      className="gallery-item absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-xl sm:rounded-2xl"
                    >
                      <div className="relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl border border-ink/15 bg-paper shadow-md group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105 group-active:scale-95 group-hover:border-ink/40">
                        {!isFailed ? (
                          <img
                            src={item.image}
                            alt={`${item.title} (${item.category})`}
                            onError={() => markFailed(item.id)}
                            draggable={false}
                            className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                          />
                        ) : (
                          <div className="w-full h-full bg-ink/5 p-3 flex flex-col justify-between text-ink text-left">
                            <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
                              <span className="tabular-nums">0{i + 1}</span>
                              <ImageOff className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                            <p className="text-xs font-bold line-clamp-2">
                              {item.title}
                            </p>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Touch Rotation Step Controls */}
          <div className="md:hidden px-4 pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => stepOrbit(-1)}
              aria-label="Rotate orbit backward"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-ink/15 bg-ink/5 text-ink hover:bg-ink/10 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 px-2">
              Spin wheel or tap piece
            </span>
            <button
              type="button"
              onClick={() => stepOrbit(1)}
              aria-label="Rotate orbit forward"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-ink/15 bg-ink/5 text-ink hover:bg-ink/10 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      ) : (
        /* Mode 2: Aspect-Accurate Uncropped Grids */
        <div className="container max-w-6xl mx-auto space-y-12 sm:space-y-14">
          {(filter === "all" || filter === "graphics") && (
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 mb-5 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-ink">
                  Graphic Design
                </h3>
                <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  1:1 Brand Marks
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {graphicsList.map((item, i) => (
                  <div key={item.id}>
                    <GridCard
                      item={item}
                      index={i}
                      failed={Boolean(failedIds[item.id])}
                      onError={() => markFailed(item.id)}
                      onSelect={() => setSelectedId(item.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {(filter === "all" || filter === "thumbnails") && (
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 mb-5 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-ink">
                  Thumbnail Design
                </h3>
                <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  16:9 YouTube &amp; Gaming
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {thumbnailsList.map((item, i) => (
                  <div key={item.id}>
                    <GridCard
                      item={item}
                      index={i}
                      failed={Boolean(failedIds[item.id])}
                      onError={() => markFailed(item.id)}
                      onSelect={() => setSelectedId(item.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <MediaLightbox
        item={selectedItem}
        index={selectedIndex >= 0 ? selectedIndex : null}
        totalCount={filteredWorks.length}
        aspect={selectedItem?.aspect ?? "square"}
        failed={selectedItem ? Boolean(failedIds[selectedItem.id]) : false}
        onImageError={() => {
          if (selectedItem) markFailed(selectedItem.id);
        }}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
        onClose={() => setSelectedId(null)}
      />
    </section>
  );
}

function GridCard({
  item,
  index,
  failed,
  onError,
  onSelect,
}: {
  item: VisualWork;
  index: number;
  failed: boolean;
  onError: () => void;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Preview ${item.title} (${item.category})`}
      className="group w-full text-left cursor-pointer active:scale-[0.99] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-2xl"
    >
      <div
        className={`${
          item.aspect === "video" ? "aspect-video" : "aspect-square"
        } w-full overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 shadow-sm group-hover:shadow-xl transition-all duration-300`}
      >
        {!failed ? (
          <img
            src={item.image}
            alt={`${item.title} (${item.category})`}
            onError={onError}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between text-ink">
            <div className="flex items-center justify-between text-xs font-mono opacity-70">
              <span className="tabular-nums">0{index + 1}</span>
              <ImageOff className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                {item.category}
              </p>
              <p className="text-lg font-bold">{item.title}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 px-1">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1">
          <span>{item.category}</span>
          {item.note && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{item.note}</span>
            </>
          )}
        </div>
        <h4 className="text-base sm:text-lg font-bold text-ink group-hover:underline underline-offset-4">
          {item.title}
        </h4>
      </div>
    </button>
  );
}
