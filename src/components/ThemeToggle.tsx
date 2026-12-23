"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "linknamu-theme";

function readCurrentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(function syncThemeFromDocument() {
    setTheme(readCurrentTheme());
  }, []);

  function handleToggle(): void {
    const next: Theme = readCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem(THEME_STORAGE_KEY, next);
    setTheme(next);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "밝은 화면으로 전환" : "어두운 화면으로 전환"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg shadow-sm transition hover:scale-105 dark:border-zinc-700 dark:bg-zinc-800"
    >
      {/* 하이드레이션 전에는 아이콘을 비워 두어 깜빡임을 막습니다. */}
      <span aria-hidden="true">{theme === null ? "" : isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}
