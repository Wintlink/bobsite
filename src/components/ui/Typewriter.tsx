"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  words: string[];
  className?: string;
  cursorClassName?: string;
};

export function Typewriter({ words, className, cursorClassName }: Props) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];

    if (!deleting && sub === current.length) {
      const t = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(t);
    }
    if (deleting && sub === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSub((s) => s + (deleting ? -1 : 1)),
      deleting ? 45 : 95
    );
    return () => clearTimeout(t);
  }, [sub, deleting, index, words]);

  const current = words[index % words.length];

  return (
    <span className={className} aria-label={words.join(", ")}>
      {current.slice(0, sub)}
      <span
        className={cn(
          "ml-0.5 inline-block w-[3px] -translate-y-1 animate-pulse rounded-full bg-current align-middle",
          cursorClassName
        )}
        style={{ height: "0.82em" }}
        aria-hidden
      />
    </span>
  );
}
