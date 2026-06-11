"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Briefcase, MapPin, CalendarDays } from "lucide-react";
import { activityTypes } from "@/lib/data";
import { cn } from "@/lib/utils";

const demoCities = [
  "Montpellier",
  "Pérols",
  "Nîmes",
  "Marseille",
  "Lyon",
  "Paris",
];

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [profession, setProfession] = useState("");
  const [ville, setVille] = useState("");
  const [quand, setQuand] = useState("");

  const fields = [
    {
      icon: Briefcase,
      label: "Profession",
      placeholder: "Sophrologue, Coach, Yoga…",
      type: "text" as const,
      value: profession,
      onChange: setProfession,
      list: "searchbar-professions",
    },
    {
      icon: MapPin,
      label: "Ville",
      placeholder: "Paris, Lyon, Marseille…",
      type: "text" as const,
      value: ville,
      onChange: setVille,
      list: "searchbar-villes",
    },
    {
      icon: CalendarDays,
      label: "Quand",
      placeholder: "Date, Heure…",
      type: "date" as const,
      value: quand,
      onChange: setQuand,
      list: undefined,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (profession.trim()) params.set("profession", profession.trim());
    if (ville.trim()) params.set("ville", ville.trim());
    if (quand) params.set("quand", quand);
    const qs = params.toString();
    router.push(qs ? `/espaces?${qs}` : "/espaces");
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Rechercher un espace professionnel"
      className={cn(
        "flex flex-col gap-2 rounded-[26px] border border-line bg-white/90 p-2 shadow-card backdrop-blur-xl sm:flex-row sm:items-center",
        className
      )}
    >
      {fields.map((f, i) => (
        <div
          key={f.label}
          className={cn(
            "group flex flex-1 items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:bg-parchment/60 focus-within:bg-parchment/60",
            i < fields.length - 1 && "sm:border-r sm:border-line"
          )}
        >
          <f.icon size={18} className="shrink-0 text-azure" />
          <label className="flex w-full flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              {f.label}
            </span>
            <input
              type={f.type}
              list={f.list}
              value={f.value}
              onChange={(e) => f.onChange(e.target.value)}
              placeholder={f.placeholder}
              aria-label={f.label}
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-muted/60 [color-scheme:light]"
            />
          </label>
        </div>
      ))}

      {/* suggestions */}
      <datalist id="searchbar-professions">
        {activityTypes.map((a) => (
          <option key={a} value={a} />
        ))}
      </datalist>
      <datalist id="searchbar-villes">
        {demoCities.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <button
        type="submit"
        className="btn-accent group/btn h-[52px] shrink-0 px-7 sm:rounded-2xl"
      >
        <Search size={18} className="transition-transform group-hover/btn:scale-110" />
        Rechercher
      </button>
    </form>
  );
}
