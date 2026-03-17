"use client";

import { useTheme } from "next-themes";

interface NavbarProps {
  mode: "scroll" | "game";
  setMode: (mode: "scroll" | "game") => void;
}

export default function Navbar({ mode, setMode }: NavbarProps) {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[var(--bg-secondary)] border-b border-white/10">
      <span className="font-display font-bold text-lg text-[var(--accent-red)]">MX</span>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        <button
          onClick={() => setMode(mode === "scroll" ? "game" : "scroll")}
          className="text-sm px-4 py-1.5 rounded-full border border-[var(--accent-red)] text-[var(--accent-red)] hover:bg-[var(--accent-red)] hover:text-white transition-colors"
        >
          {mode === "scroll" ? "Play Mode" : "Resume Mode"}
        </button>
      </div>
    </nav>
  );
}
