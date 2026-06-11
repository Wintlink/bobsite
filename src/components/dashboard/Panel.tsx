import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "light" | "steel" | "navy";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  /** optional header */
  title?: string;
  /** small badge after the title, e.g. "(4)" */
  badge?: string;
  /** right-aligned action label, e.g. "Détail" or "Tout voir" */
  action?: string;
  actionHref?: string;
  /** custom right-side node (overrides action) */
  headerRight?: React.ReactNode;
};

const surfaces: Record<Variant, string> = {
  light: "bg-white ring-1 ring-line/70 shadow-soft",
  steel:
    "bg-gradient-to-br from-steel to-steel-dark text-cream ring-1 ring-white/10 shadow-card",
  navy: "bg-gradient-to-br from-navy via-navy-soft to-navy-deep text-cream ring-1 ring-white/10 shadow-card",
};

export function Panel({
  children,
  className,
  variant = "light",
  title,
  badge,
  action,
  actionHref = "#",
  headerRight,
}: Props) {
  const dark = variant !== "light";
  return (
    <div className={cn("rounded-3xl p-5 sm:p-6", surfaces[variant], className)}>
      {(title || action || headerRight) && (
        <div className="mb-5 flex items-center justify-between gap-3">
          {title && (
            <h3
              className={cn(
                "font-display text-lg font-semibold leading-none",
                dark ? "text-cream" : "text-ink"
              )}
            >
              {title}
              {badge && (
                <span
                  className={cn(
                    "ml-1.5 text-sm font-bold",
                    dark ? "text-azure-soft" : "text-azure"
                  )}
                >
                  {badge}
                </span>
              )}
            </h3>
          )}
          {headerRight
            ? headerRight
            : action && (
                <Link
                  href={actionHref}
                  className={cn(
                    "group inline-flex items-center gap-1 text-xs font-bold transition-colors",
                    dark
                      ? "text-azure-soft hover:text-white"
                      : "text-azure hover:text-azure/80"
                  )}
                >
                  {action}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}
        </div>
      )}
      {children}
    </div>
  );
}
