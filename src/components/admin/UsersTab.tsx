"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Trash2, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AdminUser, Notify } from "./adminTypes";
import {
  apiJson,
  EASE,
  EmptyState,
  ErrorState,
  formatDate,
  Panel,
  RoleBadge,
  SkeletonRows,
  sortByCreatedDesc,
} from "./AdminUi";

const PROTECTED_HINT = "Compte de démonstration protégé";

const ROLE_OPTIONS: { value: AdminUser["role"]; label: string }[] = [
  { value: "pro", label: "Pro" },
  { value: "hote", label: "Hôte" },
  { value: "admin", label: "Admin" },
];

export function UsersTab({ notify }: { notify: Notify }) {
  const [items, setItems] = useState<AdminUser[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setItems(null);
    try {
      const json = await apiJson<{ ok: boolean; users: AdminUser[] }>("/api/users");
      setItems(sortByCreatedDesc(json.users ?? []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de charger les utilisateurs.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function changeRole(user: AdminUser, role: AdminUser["role"]) {
    const prev = items;
    setItems((list) => (list ? list.map((u) => (u.id === user.id ? { ...u, role } : u)) : list));
    try {
      await apiJson(`/api/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      notify("ok", `Rôle de ${user.name} mis à jour.`);
    } catch (err) {
      setItems(prev ?? null);
      notify("err", err instanceof Error ? err.message : "Échec de la mise à jour du rôle.");
    }
  }

  async function remove(user: AdminUser) {
    if (!window.confirm(`Supprimer le compte de ${user.name} (${user.email}) ?`)) return;
    try {
      await apiJson(`/api/users/${user.id}`, { method: "DELETE" });
      setItems((list) => (list ? list.filter((u) => u.id !== user.id) : list));
      notify("ok", `Compte de ${user.name} supprimé.`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la suppression.");
    }
  }

  return (
    <Panel
      title="Utilisateurs"
      icon={Users}
      description={
        items
          ? `${items.length} compte${items.length > 1 ? "s" : ""} enregistré${
              items.length > 1 ? "s" : ""
            }`
          : "Gérez les rôles et les comptes de la plateforme."
      }
    >
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items === null ? (
        <SkeletonRows count={5} height={72} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Aucun utilisateur"
          hint="Les comptes créés via la page d'inscription apparaîtront ici."
        />
      ) : (
        <ul className="divide-y divide-line">
          <AnimatePresence initial={false}>
            {items.map((u) => (
              <motion.li
                key={u.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4 sm:px-6"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={u.avatar}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-line"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate font-display text-[15px] font-bold text-ink">
                      {u.name}
                    </span>
                    <RoleBadge role={u.role} />
                    {u.seeded && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[10px] font-bold text-muted"
                        title={PROTECTED_HINT}
                      >
                        <Lock size={9} aria-hidden />
                        démo
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-muted">{u.email}</div>
                  <div className="mt-0.5 text-[11px] text-muted/70">
                    Créé le {formatDate(u.createdAt)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span title={u.seeded ? PROTECTED_HINT : undefined}>
                    <select
                      value={u.role}
                      disabled={u.seeded}
                      onChange={(e) => changeRole(u, e.target.value as AdminUser["role"])}
                      aria-label={`Rôle de ${u.name}${u.seeded ? ` — ${PROTECTED_HINT}` : ""}`}
                      className={cn(
                        "rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-ink outline-none transition-colors focus:border-azure/60 focus-visible:ring-2 focus-visible:ring-azure/30",
                        u.seeded && "cursor-not-allowed opacity-40"
                      )}
                    >
                      {ROLE_OPTIONS.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </span>
                  <span title={u.seeded ? PROTECTED_HINT : undefined}>
                    <button
                      onClick={() => remove(u)}
                      disabled={u.seeded}
                      aria-label={`Supprimer le compte de ${u.name}${
                        u.seeded ? ` — ${PROTECTED_HINT}` : ""
                      }`}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-muted"
                    >
                      <Trash2 size={14} />
                    </button>
                  </span>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Panel>
  );
}
