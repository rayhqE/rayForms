import { type ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "~/components/ui/button";

function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid w-full auto-rows-[20rem] grid-cols-3 gap-4", className)}>
      {children}
    </div>
  );
}

function BentoCard({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}: {
  name: string;
  className: string;
  background: ReactNode;
  Icon: React.ElementType;
  description: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div
      className={cn(
        "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl border-2 border-black bg-white shadow-[4px_4px_0px_black] transition-shadow hover:shadow-[6px_6px_0px_black]",
        className,
      )}
    >
      <div className="absolute inset-0">{background}</div>
      <div className="pointer-events-none relative z-10 flex flex-col gap-1 p-6 mt-auto transition-transform duration-300 group-hover:-translate-y-8">
        <Icon className="size-8 text-foreground/70" />
        <h3 className="text-lg font-bold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {href && cta && (
        <div className="pointer-events-none relative z-10 flex w-full translate-y-8 px-6 pb-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button variant="ghost" asChild size="sm" className="pointer-events-auto gap-1">
            <a href={href}>
              {cta} <ArrowRightIcon className="size-4" />
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}

export { BentoGrid, BentoCard };
