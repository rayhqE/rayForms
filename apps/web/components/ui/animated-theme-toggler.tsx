"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function AnimatedThemeToggler() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="size-9" />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative size-9 rounded-md border-2 border-black shadow-[2px_2px_0px_black] bg-background overflow-hidden transition-all hover:shadow-[3px_3px_0px_black] hover:translate-[-1px] active:shadow-none active:translate-[2px]"
    >
      {/* Sun */}
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          transform: isDark ? "translateY(-100%) rotate(-90deg)" : "translateY(0) rotate(0deg)",
          opacity: isDark ? 0 : 1,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>

      {/* Moon */}
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          transform: isDark ? "translateY(0) rotate(0deg)" : "translateY(100%) rotate(90deg)",
          opacity: isDark ? 1 : 0,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>
    </button>
  );
}
