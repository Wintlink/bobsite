"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Inbox, Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ContactMessage, Notify } from "./adminTypes";
import {
  apiJson,
  EASE,
  EmptyState,
  ErrorState,
  formatDateTime,
  Panel,
  SkeletonRows,
  sortByCreatedDesc,
} from "./AdminUi";

export function MessagesTab({
  notify,
  onUnreadCount,
}: {
  notify: Notify;
  onUnreadCount: (n: number) => void;
}) {
  const [items, setItems] = useState<ContactMessage[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setItems(null);
    try {
      const json = await apiJson<{ ok: boolean; messages: ContactMessage[] }>("/api/contact");
      setItems(sortByCreatedDesc(json.messages ?? []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de charger les messages.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /* synchronise le badge de l'onglet */
  useEffect(() => {
    if (items) onUnreadCount(items.filter((m) => !m.read).length);
  }, [items, onUnreadCount]);

  async function toggleRead(message: ContactMessage) {
    const next = !message.read;
    const prev = items;
    setItems((list) =>
      list ? list.map((m) => (m.id === message.id ? { ...m, read: next } : m)) : list
    );
    try {
      await apiJson(`/api/contact/${message.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: next }),
      });
      notify("ok", next ? "Message marqué comme lu." : "Message marqué comme non lu.");
    } catch (err) {
      setItems(prev ?? null);
      notify("err", err instanceof Error ? err.message : "Échec de la mise à jour.");
    }
  }

  async function remove(message: ContactMessage) {
    if (!window.confirm(`Supprimer le message de ${message.name} ?`)) return;
    try {
      await apiJson(`/api/contact/${message.id}`, { method: "DELETE" });
      setItems((list) => (list ? list.filter((m) => m.id !== message.id) : list));
      if (expanded === message.id) setExpanded(null);
      notify("ok", "Message supprimé.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la suppression.");
    }
  }

  const unread = items?.filter((m) => !m.read).length ?? 0;

  return (
    <Panel
      title="Messages reçus"
      icon={Inbox}
      description={
        items
          ? `${items.length} message${items.length > 1 ? "s" : ""} · ${unread} non lu${
              unread > 1 ? "s" : ""
            }`
          : "Les messages envoyés depuis la page contact."
      }
    >
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items === null ? (
        <SkeletonRows count={5} height={64} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="Boîte de réception vide"
          hint="Les messages envoyés via le formulaire de contact apparaîtront ici."
        />
      ) : (
        <ul className="divide-y divide-line">
          <AnimatePresence initial={false}>
            {items.map((m) => {
              const isOpen = expanded === m.id;
              return (
                <motion.li
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={cn("transition-colors", !m.read && "bg-azure/[0.04]")}
                >
                  <button
                    onClick={() => setExpanded(isOpen ? null : m.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-azure/40 sm:px-6"
                  >
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        m.read ? "bg-line" : "bg-azure"
                      )}
                      aria-hidden
                    />
                    <span className="sr-only">{m.read ? "Message lu" : "Message non lu"}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span
                          className={cn(
                            "text-sm text-ink",
                            m.read ? "font-semibold" : "font-bold"
                          )}
                        >
                          {m.name}
                        </span>
                        <span className="truncate text-xs text-muted">{m.email}</span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block truncate text-sm",
                          m.read ? "text-muted" : "font-bold text-ink"
                        )}
                      >
                        {m.subject}
                      </span>
                    </span>
                    <span className="hidden shrink-0 text-[11px] text-muted sm:block">
                      {formatDateTime(m.createdAt)}
                    </span>
                    <ChevronDown
                      size={16}
                      aria-hidden
                      className={cn(
                        "shrink-0 text-muted transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line/70 bg-parchment/30 px-5 py-4 sm:px-6">
                          <p className="text-[11px] text-muted sm:hidden">
                            Reçu le {formatDateTime(m.createdAt)}
                          </p>
                          <p className="mt-1 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-ink/85 sm:mt-0">
                            {m.message}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <a
                              href={`mailto:${m.email}?subject=${encodeURIComponent(
                                `Re: ${m.subject}`
                              )}`}
                              className="btn-accent px-4 py-2 text-xs"
                            >
                              <Reply size={13} aria-hidden />
                              Répondre
                            </a>
                            <button
                              onClick={() => toggleRead(m)}
                              className="btn-ghost px-4 py-2 text-xs"
                            >
                              {m.read ? (
                                <Mail size={13} aria-hidden />
                              ) : (
                                <MailOpen size={13} aria-hidden />
                              )}
                              {m.read ? "Marquer non lu" : "Marquer lu"}
                            </button>
                            <button
                              onClick={() => remove(m)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                            >
                              <Trash2 size={13} aria-hidden />
                              Supprimer
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </Panel>
  );
}
