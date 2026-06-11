"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AtSign, Check, Copy, Send } from "lucide-react";
import type { NewsletterEntry, Notify } from "./adminTypes";
import {
  apiJson,
  EASE,
  EmptyState,
  ErrorState,
  formatDate,
  Panel,
  SkeletonRows,
  sortByCreatedDesc,
} from "./AdminUi";

export function NewsletterTab({ notify }: { notify: Notify }) {
  const [items, setItems] = useState<NewsletterEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    setItems(null);
    try {
      const json = await apiJson<{ ok: boolean; entries: NewsletterEntry[] }>("/api/newsletter");
      setItems(sortByCreatedDesc(json.entries ?? []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de charger la newsletter.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function copyEmails() {
    if (!items || items.length === 0) return;
    try {
      await navigator.clipboard.writeText(items.map((e) => e.email).join(", "));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      notify("err", "Impossible de copier — vérifiez les permissions du navigateur.");
    }
  }

  return (
    <Panel
      title="Newsletter"
      icon={Send}
      description={
        items
          ? `${items.length} inscrit${items.length > 1 ? "s" : ""} à la lettre d'information`
          : "Les emails collectés via le pied de page du site."
      }
      actions={
        <button
          onClick={copyEmails}
          disabled={!items || items.length === 0}
          className="btn-ghost px-4 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-40"
          aria-live="polite"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-600" aria-hidden />
              Copiés !
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden />
              Copier les emails
            </>
          )}
        </button>
      }
    >
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items === null ? (
        <SkeletonRows count={5} height={52} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={AtSign}
          title="Aucun inscrit pour le moment"
          hint="Les inscriptions à la newsletter depuis le site apparaîtront ici."
        />
      ) : (
        <ul className="grid gap-x-6 p-5 sm:grid-cols-2 sm:p-6">
          {items.map((entry, i) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE, delay: Math.min(i * 0.03, 0.4) }}
              className="flex items-center justify-between gap-3 border-b border-line/60 py-2.5 last:border-0 sm:[&:nth-last-child(2)]:border-0"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-azure/10 text-azure">
                  <AtSign size={13} aria-hidden />
                </span>
                <span className="truncate text-sm font-semibold text-ink">{entry.email}</span>
              </span>
              <span className="shrink-0 text-[11px] text-muted">{formatDate(entry.createdAt)}</span>
            </motion.li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
