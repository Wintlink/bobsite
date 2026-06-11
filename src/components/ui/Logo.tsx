import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  tone?: "ink" | "light";
  showTagline?: boolean;
  className?: string;
};

export function Logo({ tone = "ink", showTagline = true, className }: Props) {
  const text = tone === "light" ? "text-cream" : "text-ink";
  const sub = tone === "light" ? "text-cream/55" : "text-muted";
  const fill = tone === "light" ? "#FBF7EF" : "#2B3D4F";
  const eye = tone === "light" ? "#2B3D4F" : "#FBF7EF";

  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 220 286"
        className="h-8 w-auto transition-transform duration-500 group-hover:-translate-y-0.5"
        aria-hidden
      >
        <path
          d="M110 278 C 58 206, 16 156, 16 102 a 94 94 0 1 1 188 0 C 204 156, 162 206, 110 278 Z"
          fill={fill}
        />
        <circle cx="80" cy="98" r="15" fill={eye} />
        <circle cx="140" cy="98" r="15" fill={eye} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-xl font-semibold tracking-tight", text)}>
          ProLodges
        </span>
        {showTagline && (
          <span className={cn("mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em]", sub)}>
            Flex your Workspace
          </span>
        )}
      </span>
    </Link>
  );
}
