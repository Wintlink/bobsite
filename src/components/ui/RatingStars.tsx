import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  reviews?: number;
  size?: number;
  className?: string;
  starClassName?: string;
  showValue?: boolean;
};

export function RatingStars({
  value,
  reviews,
  size = 14,
  className,
  starClassName = "text-star",
  showValue = true,
}: Props) {
  const rounded = Math.round(value);
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-[1px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            width={size}
            height={size}
            className={cn(i < rounded ? starClassName : "text-current/25", "shrink-0")}
            fill={i < rounded ? "currentColor" : "none"}
            strokeWidth={i < rounded ? 0 : 1.5}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs font-semibold tabular-nums">
          {value.toFixed(1)}
          {reviews != null && <span className="font-medium opacity-60"> ({reviews} avis)</span>}
        </span>
      )}
    </div>
  );
}
