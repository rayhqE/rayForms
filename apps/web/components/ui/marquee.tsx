import { cn } from "cn";
import { type ComponentProps } from "react";

interface MarqueeProps extends ComponentProps<"div"> {
  pauseOnHover?: boolean;
  reverse?: boolean;
  vertical?: boolean;
}

export function Marquee({
  className,
  reverse,
  pauseOnHover,
  vertical,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden [--gap:0.75rem] [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
    >
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 [gap:var(--gap)]",
            vertical
              ? "animate-marquee-vertical flex-col"
              : "animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
