"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "~/lib/utils";

interface MagicCardProps {
  children?: React.ReactNode;
  className?: string;
  glowFrom?: string;
  glowTo?: string;
}

export function MagicCard({ children, className, glowFrom, glowTo }: MagicCardProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const from = glowFrom ?? (isDark ? "#ee4f27" : "#c084fc");
  const to = glowTo ?? (isDark ? "#6b21ef" : "#f9a8d4");

  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -999, y: -999 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative overflow-hidden rounded-xl border-2 border-black shadow-[4px_4px_0px_black]",
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="pointer-events-none absolute z-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          opacity: hovered ? 0.75 : 0,
          background: `radial-gradient(circle, ${from}, ${to}, transparent 70%)`,
          filter: "blur(32px)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
