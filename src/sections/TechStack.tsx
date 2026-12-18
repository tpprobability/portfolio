import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Chrome,
  Code2,
  Figma,
  Github,
  Layers,
  Layout,
  Server,
  Terminal,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

type SkillCategory = "all" | "languages" | "frameworks" | "tools";

interface RelatedWorkLink {
  label: string;
  kind: "GitHub Project" | "Visual Work";
  targetId: "projects" | "design";
}

interface SkillEntry {
  id: string;
  index: string;
  name: string;
  category: Exclude<SkillCategory, "all">;
  categoryLabel: string;
  focus: string;
  wide?: boolean;
  icon: LucideIcon;
  accent: string;
  summary: string;
  workLinks: RelatedWorkLink[];
}

const skills: SkillEntry[] = [
  {
    id: "cpp",
    index: "01",
    name: "C++",
    category: "languages",
    categoryLabel: "Language",
    focus: "Systems & CLI",
    wide: true,
    icon: Code2,
    accent: "text-blue-600 dark:text-blue-400",
    summary:
      "Primary language for native Windows tools and low-overhead utilities where memory control and startup speed matter.",
    workLinks: [
      { label: "FolderSort CLI", kind: "GitHub Project", targetId: "projects" },
      { label: "FrameLog Overlay", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "python",
    index: "02",
    name: "Python",
    category: "languages",
    categoryLabel: "Language",
    focus: "Automation & Bots",
    icon: Terminal,
    accent: "text-amber-600 dark:text-yellow-400",
    summary:
      "Used for Discord automation, file scripting, and fast CLI helpers backed by SQLite.",
    workLinks: [
      { label: "ModGuard Discord Bot", kind: "GitHub Project", targetId: "projects" },
      { label: "Dotfile Sync Script", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "javascript",
    index: "03",
    name: "JavaScript",
    category: "languages",
    categoryLabel: "Language",
    focus: "Browser & DOM",
    icon: Code2,
    accent: "text-amber-700 dark:text-yellow-300",
    summary:
      "Foundation for interactive browser tooling, Canvas API exports, and runtime scripting.",
    workLinks: [
      { label: "BulkResize Web", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "html",
    index: "04",
    name: "HTML",
    category: "languages",
    categoryLabel: "Language",
    focus: "Semantic Markup",
    icon: Layout,
    accent: "text-orange-600 dark:text-orange-400",
    summary:
      "Accessible landmark structure, keyboard-first controls, and clean SEO metadata across web builds.",
    workLinks: [
      { label: "PlainNotes", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "css",
    index: "05",
    name: "CSS",
    category: "languages",
    categoryLabel: "Language",
    focus: "Responsive Layout",
    icon: Wind,
    accent: "text-sky-600 dark:text-blue-400",
    summary:
      "Fluid clamp typography, dark/light theme variables, and responsive grids across 320px–1440px screens.",
    workLinks: [
      { label: "PlainNotes", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "react",
    index: "06",
    name: "React",
    category: "frameworks",
    categoryLabel: "Framework",
    focus: "Component UI",
    wide: true,
    icon: Layout,
    accent: "text-sky-600 dark:text-blue-400",
    summary:
      "Powers interactive frontends, custom state-driven galleries, and client-side utilities.",
    workLinks: [
      { label: "BulkResize Web", kind: "GitHub Project", targetId: "projects" },
      { label: "PlainNotes", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "nextjs",
    index: "07",
    name: "Next.js",
    category: "frameworks",
    categoryLabel: "Framework",
    focus: "App Routing & SSR",
    icon: Layers,
    accent: "text-ink",
    summary:
      "Used for full-stack React sites requiring server routing, static asset optimization, and fast page loads.",
    workLinks: [
      { label: "GitHub Projects", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "nodejs",
    index: "08",
    name: "Node.js",
    category: "frameworks",
    categoryLabel: "Runtime",
    focus: "Tooling & Scripts",
    icon: Server,
    accent: "text-emerald-600 dark:text-green-400",
    summary:
      "Handles local build scripts, lightweight API utilities, and developer automation workflows.",
    workLinks: [
      { label: "Dotfile Sync Script", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "tailwind",
    index: "09",
    name: "Tailwind CSS",
    category: "frameworks",
    categoryLabel: "Framework",
    focus: "Design Systems",
    icon: Wind,
    accent: "text-cyan-600 dark:text-cyan-400",
    summary:
      "Enforces tight spacing scales, dual-theme contrast pairs, and consistent hairline surfaces.",
    workLinks: [
      { label: "PlainNotes", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "photoshop",
    index: "10",
    name: "Photoshop",
    category: "tools",
    categoryLabel: "Tool",
    focus: "16:9 Thumbnails",
    wide: true,
    icon: Layers,
    accent: "text-blue-600 dark:text-blue-400",
    summary:
      "Main compositing tool for high-contrast YouTube gaming and sports thumbnails, color grading, and cutout lighting.",
    workLinks: [
      { label: "He, Returned? (Cristiano Ronaldo)", kind: "Visual Work", targetId: "design" },
      { label: "Valorant Highlight Thumbnails", kind: "Visual Work", targetId: "design" },
    ],
  },
  {
    id: "figma",
    index: "11",
    name: "Figma",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Brand Marks & UI",
    icon: Figma,
    accent: "text-pink-600 dark:text-pink-400",
    summary:
      "Used to draft vector logo marks, grid proportions, and responsive UI wireframes before coding.",
    workLinks: [
      { label: "maq. · root% · circle", kind: "Visual Work", targetId: "design" },
    ],
  },
  {
    id: "vscode",
    index: "12",
    name: "VS Code",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Daily Editor",
    icon: Code2,
    accent: "text-sky-600 dark:text-sky-400",
    summary:
      "Primary editor configured for C++, Python debugging, and TypeScript web projects.",
    workLinks: [
      { label: "Dotfile Sync Script", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "github",
    index: "13",
    name: "GitHub",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Version Control",
    icon: Github,
    accent: "text-ink",
    summary:
      "Source hosting, release tracking, and CI-ready deployments for software utilities.",
    workLinks: [
      { label: "GitHub Projects", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "canva",
    index: "14",
    name: "Canva",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Quick Layouts",
    icon: Layout,
    accent: "text-cyan-600 dark:text-cyan-400",
    summary:
      "Handy for rapid social variants and quick client typography mockups.",
    workLinks: [
      { label: "Graphics & Thumbnails", kind: "Visual Work", targetId: "design" },
    ],
  },
  {
    id: "antigravity",
    index: "15",
    name: "Antigravity",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Agentic Coding",
    icon: Zap,
    accent: "text-amber-600 dark:text-amber-400",
    summary:
      "Used to prototype interfaces, scaffold components, and speed up iterative front-end polish.",
    workLinks: [
      { label: "GitHub Projects", kind: "GitHub Project", targetId: "projects" },
    ],
  },
  {
    id: "aistudio",
    index: "16",
    name: "Google AI Studio",
    category: "tools",
    categoryLabel: "Tool",
    focus: "Web Prototyping",
    icon: Chrome,
    accent: "text-emerald-600 dark:text-emerald-400",
    summary:
      "Used to build, preview, and deploy interactive React web apps straight from prompts.",
    workLinks: [
      { label: "BulkResize Web", kind: "GitHub Project", targetId: "projects" },
    ],
  },
];

const categoryTabs: { id: SkillCategory; label: string; count: number }[] = [
  { id: "all", label: "All", count: 16 },
  { id: "languages", label: "Languages", count: 5 },
  { id: "frameworks", label: "Frameworks", count: 4 },
  { id: "tools", label: "Tools", count: 7 },
];

export function TechStack() {
  const [activeTab, setActiveTab] = useState<SkillCategory>("all");
  const [selectedId, setSelectedId] = useState<string>("cpp");

  const visibleSkills = useMemo(() => {
    if (activeTab === "all") return skills;
    return skills.filter((s) => s.category === activeTab);
  }, [activeTab]);

  const activeSkill = useMemo(() => {
    return (
      visibleSkills.find((s) => s.id === selectedId) ?? visibleSkills[0] ?? skills[0]
    );
  }, [visibleSkills, selectedId]);

  const handleTabChange = (nextTab: SkillCategory) => {
    setActiveTab(nextTab);
    const nextList =
      nextTab === "all" ? skills : skills.filter((s) => s.category === nextTab);
    if (!nextList.some((s) => s.id === selectedId) && nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSkillSelect = (id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      const inspectorEl = document.getElementById("stack-inspector");
      if (inspectorEl) {
        const rect = inspectorEl.getBoundingClientRect();
        if (rect.top < 64) {
          inspectorEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }
  };

  const scrollToSection = (id: "projects" | "design") => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const ActiveIcon = activeSkill.icon;

  return (
    <section
      id="stack"
      className="py-12 sm:py-24 px-4 sm:px-6 bg-paper border-t border-ink/5"
    >
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-14">
          <div>
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-ink mb-2.5 sm:mb-3 text-balance">
              Stack &amp; Workflow
            </h2>
            <p className="text-sm sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed">
              Tap any language, framework, or tool to see how I use it across code and design work.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter stack categories"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-ink/5 border border-ink/10 overflow-x-auto max-w-full shrink-0"
          >
            {categoryTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-[44px] sm:min-h-[36px] px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 ${
                    isSelected
                      ? "bg-ink text-paper shadow-xs"
                      : "text-zinc-700 dark:text-zinc-300 hover:text-ink hover:bg-ink/10"
                  }`}
                >
                  {tab.label}{" "}
                  <span className="font-mono opacity-70 tabular-nums">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Selected Skill Inspector: Pinned above tile grid on mobile/tablet, sticky right on desktop */}
          <div id="stack-inspector" className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-20 scroll-mt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-ink/15 bg-ink/5 p-5 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-ink/10">
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-ink/10 bg-paper flex items-center justify-center shrink-0">
                      <ActiveIcon
                        className={`w-5 h-5 ${activeSkill.accent}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs font-mono text-zinc-600 dark:text-zinc-400">
                        {activeSkill.index} · {activeSkill.categoryLabel}
                      </p>
                      <h3 className="text-lg sm:text-2xl font-bold text-ink tracking-tight">
                        {activeSkill.name}
                      </h3>
                    </div>
                  </div>

                  <span className="text-[11px] sm:text-xs font-mono text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                    {activeSkill.focus}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-5 sm:mb-6">
                  {activeSkill.summary}
                </p>

                <div>
                  <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2.5 sm:mb-3">
                    Used In
                  </p>
                  <div className="flex flex-col gap-2">
                    {activeSkill.workLinks.map((work) => (
                      <button
                        key={work.label}
                        type="button"
                        onClick={() => scrollToSection(work.targetId)}
                        className="group/link w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-ink/10 bg-paper hover:bg-ink hover:text-paper hover:border-ink active:scale-[0.98] transition-all flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                      >
                        <div>
                          <span className="block text-sm font-semibold">
                            {work.label}
                          </span>
                          <span className="block text-[11px] font-mono opacity-70">
                            {work.kind}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Bento Matrix */}
          <div className="order-2 lg:order-1 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
            {visibleSkills.map((skill) => {
              const isSelected = activeSkill.id === skill.id;
              const Icon = skill.icon;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => handleSkillSelect(skill.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl border p-3.5 sm:p-5 transition-all duration-200 cursor-pointer active:scale-[0.97] flex flex-col justify-between min-h-[108px] sm:min-h-[118px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                    activeTab === "all" && skill.wide ? "sm:col-span-2" : ""
                  } ${
                    isSelected
                      ? "bg-ink text-paper border-ink shadow-xl"
                      : "bg-ink/5 text-ink border-ink/10 hover:border-ink/30 hover:bg-ink/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full mb-3 sm:mb-4">
                    <Icon
                      className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                        isSelected ? "text-paper" : skill.accent
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isSelected
                          ? "text-paper/65"
                          : "text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {skill.index}
                    </span>
                  </div>

                  <div>
                    <div
                      className={`text-[11px] font-mono mb-0.5 leading-snug ${
                        isSelected
                          ? "text-paper/75"
                          : "text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      <span className="sm:hidden">{skill.focus}</span>
                      <span className="hidden sm:inline truncate block">
                        {skill.categoryLabel} · {skill.focus}
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-bold tracking-tight">
                      {skill.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
