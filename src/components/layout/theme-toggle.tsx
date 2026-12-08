"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { THEME_STORAGE_KEY } from "./theme-script";

function applyTheme(dark: boolean) {
  const root = document.documentElement;
  // Disable transitions for one frame so every surface switches at once.
  root.classList.add("theme-switching");
  root.classList.toggle("dark", dark);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
  });
}

/**
 * Icon and label are driven purely by the `dark` class via CSS, so server and client
 * render identical markup (no hydration mismatch, no flash).
 */
export function ThemeToggle({ className = "icon-btn" }: { className?: string }) {
  // Follow system changes while the visitor has not made an explicit choice.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) applyTheme(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    applyTheme(nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      /* storage unavailable (private mode): theme still switches for this visit */
    }
  };

  return (
    <button type="button" onClick={toggle} className={className}>
      <Moon className="h-5 w-5 dark:hidden" strokeWidth={1.75} aria-hidden="true" />
      <Sun className="hidden h-5 w-5 dark:block" strokeWidth={1.75} aria-hidden="true" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
