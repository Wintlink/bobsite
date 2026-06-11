import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  lead: string;
  accent?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "ink" | "light";
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  lead,
  accent,
  align = "left",
  className,
  tone = "ink",
  size = "lg",
}: Props) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "eyebrow mb-3 inline-block",
            tone === "light" && "text-azure-soft"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display font-semibold leading-[1.05]",
          size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          tone === "light" ? "text-cream" : "text-ink"
        )}
      >
        {lead}{" "}
        {accent && (
          <span className={tone === "light" ? "text-azure-soft" : "text-azure"}>
            {accent}
          </span>
        )}
      </h2>
    </div>
  );
}
