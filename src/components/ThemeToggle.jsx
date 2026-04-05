import { Sun, Moon } from "lucide-react";
import { useFinance } from "../FinanceContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useFinance();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-600 shadow-sm transition hover:bg-slate-50 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-amber-200/90 dark:shadow-none dark:hover:bg-white/[0.09] ${className}`}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
    </button>
  );
}
