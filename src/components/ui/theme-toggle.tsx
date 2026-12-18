"use client"

import { Moon, Sun } from "lucide-react"
import { cn } from "@/src/lib/utils"
import { useTheme } from "@/src/components/theme-provider"

interface ThemeToggleProps {
  className?: string
  compact?: boolean
}

export function ThemeToggle({ className, compact = false }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={cn(
        "inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full cursor-pointer active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50",
        className
      )}
    >
      <span
        className={cn(
          "flex rounded-full transition-all duration-300",
          compact ? "w-14 h-7 p-0.5" : "w-16 h-8 p-1",
          isDark
            ? "bg-zinc-950 border border-zinc-800"
            : "bg-white border border-zinc-300 shadow-xs"
        )}
      >
        <span className="flex justify-between items-center w-full">
          <span
            className={cn(
              "flex justify-center items-center rounded-full transition-transform duration-300",
              compact ? "w-5.5 h-5.5" : "w-6 h-6",
              isDark
                ? "transform translate-x-0 bg-zinc-800"
                : compact
                ? "transform translate-x-7 bg-zinc-200"
                : "transform translate-x-8 bg-zinc-200"
            )}
          >
            {isDark ? (
              <Moon className={cn(compact ? "w-3.5 h-3.5" : "w-4 h-4", "text-white")} strokeWidth={1.5} />
            ) : (
              <Sun className={cn(compact ? "w-3.5 h-3.5" : "w-4 h-4", "text-zinc-800")} strokeWidth={1.5} />
            )}
          </span>
          <span
            className={cn(
              "flex justify-center items-center rounded-full transition-transform duration-300",
              compact ? "w-5.5 h-5.5" : "w-6 h-6",
              isDark
                ? "bg-transparent"
                : compact
                ? "transform -translate-x-7"
                : "transform -translate-x-8"
            )}
          >
            {isDark ? (
              <Sun className={cn(compact ? "w-3.5 h-3.5" : "w-4 h-4", "text-zinc-400")} strokeWidth={1.5} />
            ) : (
              <Moon className={cn(compact ? "w-3.5 h-3.5" : "w-4 h-4", "text-zinc-900")} strokeWidth={1.5} />
            )}
          </span>
        </span>
      </span>
    </button>
  )
}
