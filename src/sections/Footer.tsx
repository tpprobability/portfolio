export function Footer() {
  return (
    <footer className="py-8 sm:py-12 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] px-4 sm:px-6 bg-paper border-t border-ink/5">
      <div className="container max-w-6xl mx-auto text-center">
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-mono uppercase tracking-widest">
          © 2026 Rasad • Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
