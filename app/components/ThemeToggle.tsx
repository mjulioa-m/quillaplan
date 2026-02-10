"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/80 bg-white/80 text-amber-700 hover:bg-amber-50 dark:border-gray-600 dark:bg-gray-800 dark:text-amber-400 dark:hover:bg-gray-700 transition-colors"
      aria-label={theme === "dark" ? "Usar modo claro" : "Usar modo oscuro"}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" aria-hidden />
      ) : (
        <Moon className="h-5 w-5" aria-hidden />
      )}
    </button>
  );
}
