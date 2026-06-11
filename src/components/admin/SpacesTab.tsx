"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Loader2,
  MapPin,
  MapPinOff,
  Pencil,
  Plus,
  RefreshCcw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { activityTypes } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { DbMode, Notify, SpaceRow } from "./adminTypes";
import { apiJson, EASE, EmptyState, Field, inputCls, Panel, SkeletonRows } from "./AdminUi";

const MapPicker = dynamic(() => import("@/components/admin/AdminMapPicker"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-azure-pale/30 text-sm font-semibold text-steel">
      Chargement de la carte…
    </div>
  ),
});

/* --------------------------------- Form state ------------------------------ */

type FormState = {
  name: string;
  category: string;
  city: string;
  district: string;
  surface: string;
  capacity: string;
  priceHour: string;
  priceDay: string;
  priceMonth: string;
  lat: number | null;
  lng: number | null;
};

const EMPTY_FORM: FormState = {
  name: "",
  category: activityTypes[0],
  city: "",
  district: "",
  surface: "30",
  capacity: "4",
  priceHour: "30",
  priceDay: "110",
  priceMonth: "1200",
  lat: null,
  lng: null,
};

function spaceToForm(row: SpaceRow): FormState {
  return {
    name: row.name,
    category: row.category,
    city: row.city,
    district: row.district,
    surface: String(row.surface),
    capacity: String(row.capacity),
    priceHour: String(row.price.hour),
    priceDay: String(row.price.day),
    priceMonth: String(row.price.month),
    lat: row.coords.lat,
    lng: row.coords.lng,
  };
}

function buildBody(form: FormState) {
  return {
    name: form.name.trim(),
    category: form.category,
    city: form.city.trim(),
    district: form.district.trim(),
    surface: Number(form.surface),
    capacity: Number(form.capacity),
    priceHour: Number(form.priceHour),
    priceDay: Number(form.priceDay),
    priceMonth: Number(form.priceMonth),
    lat: form.lat,
    lng: form.lng,
  };
}

/* ------------------------------ Champs partagés ----------------------------- */

function PositionHint({ lat, lng }: { lat: number | null; lng: number | null }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold",
        lat != null ? "bg-azure/10 text-azure" : "bg-amber-50 text-amber-700"
      )}
      role="status"
    >
      <MapPin size={14} aria-hidden />
      {lat != null
        ? `Position : ${lat}, ${lng}`
        : "Aucune position — cliquez sur la carte ci-dessus"}
    </div>
  );
}

function SpaceFields({
  form,
  update,
  autoFocusName,
}: {
  form: FormState;
  update: (patch: Partial<FormState>) => void;
  autoFocusName?: boolean;
}) {
  return (
    <>
      <Field label="Nom de l'espace">
        <input
          required
          minLength={2}
          autoFocus={autoFocusName}
          value={form.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="Studio Pilates Centre"
          className={inputCls}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Catégorie">
          <select
            value={form.category}
            onChange={(e) => update({ category: e.target.value })}
            className={inputCls}
          >
            {activityTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Ville">
          <input
            required
            value={form.city}
            onChange={(e) => update({ city: e.target.value })}
            placeholder="Montpellier"
            className={inputCls}
          />
        </Field>
        <Field label="Quartier">
          <input
            value={form.district}
            onChange={(e) => update({ district: e.target.value })}
            placeholder="Écusson"
            className={inputCls}
          />
        </Field>
        <Field label="Surface (m²)">
          <input
            required
            type="number"
            min={1}
            value={form.surface}
            onChange={(e) => update({ surface: e.target.value })}
            className={inputCls}
          />
        </Field>
        <Field label="Capacité (pers.)">
          <input
            required
            type="number"
            min={1}
            value={form.capacity}
            onChange={(e) => update({ capacity: e.target.value })}
            className={inputCls}
          />
        </Field>
        <Field label="Prix / heure (€)">
          <input
            required
            type="number"
            min={0}
            value={form.priceHour}
            onChange={(e) => update({ priceHour: e.target.value })}
            className={inputCls}
          />
        </Field>
        <Field label="Prix / journée (€)">
          <input
            required
            type="number"
            min={0}
            value={form.priceDay}
            onChange={(e) => update({ priceDay: e.target.value })}
            className={inputCls}
          />
        </Field>
        <Field label="Prix / mois (€)">
          <input
            required
            type="number"
            min={0}
            value={form.priceMonth}
            onChange={(e) => update({ priceMonth: e.target.value })}
            className={inputCls}
          />
        </Field>
      </div>
    </>
  );
}

/* ------------------------------- Modale édition ----------------------------- */

function EditModal({
  row,
  dbMode,
  notify,
  onClose,
  onSaved,
}: {
  row: SpaceRow;
  dbMode: DbMode;
  notify: Notify;
  onClose: () => void;
  onSaved: (updated: SpaceRow) => void;
}) {
  const [form, setForm] = useState<FormState>(() => spaceToForm(row));
  const [saving, setSaving] = useState(false);
  const update = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (form.lat == null || form.lng == null) {
      notify("err", "Cliquez sur la carte pour positionner le point.");
      return;
    }
    setSaving(true);
    try {
      const json = await apiJson<{ ok: boolean; space: SpaceRow }>(`/api/spaces/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildBody(form)),
      });
      notify("ok", `« ${json.space?.name ?? form.name} » mis à jour.`);
      onSaved({ ...row, ...json.space });
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la modification.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[900] grid place-items-center overflow-y-auto bg-ink/45 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.97 }}
        transition={{ duration: 0.3, ease: EASE }}
        role="dialog"
        aria-modal="true"
        aria-label={`Modifier ${row.name}`}
        className="my-6 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-float ring-1 ring-line/70"
      >
        <div className="flex items-center justify-between border-b border-line bg-parchment/50 px-6 py-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Pencil size={17} className="text-azure" aria-hidden />
              Modifier le point
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Déplacez le marqueur ou cliquez sur la carte pour repositionner l&apos;espace.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer la fenêtre de modification"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-navy hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
          >
            <X size={16} />
          </button>
        </div>

        <div className="h-[220px]">
          <MapPicker
            lat={form.lat}
            lng={form.lng}
            onPick={(lat, lng) => update({ lat, lng })}
          />
        </div>

        <form onSubmit={handleSave} className="max-h-[46vh] space-y-4 overflow-y-auto p-6">
          <PositionHint lat={form.lat} lng={form.lng} />
          <SpaceFields form={form} update={update} autoFocusName />
          <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="btn-ghost px-5 py-2.5 text-sm">
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving || dbMode !== "mongo"}
              className="btn-primary px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              Enregistrer les modifications
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

/* ----------------------------------- Onglet --------------------------------- */

export function SpacesTab({
  spaces,
  dbMode,
  notify,
  setSpaces,
  reload,
}: {
  spaces: SpaceRow[] | null;
  dbMode: DbMode;
  notify: Notify;
  setSpaces: React.Dispatch<React.SetStateAction<SpaceRow[] | null>>;
  reload: () => Promise<void>;
}) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [editing, setEditing] = useState<SpaceRow | null>(null);
  const update = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const rows = spaces ?? [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.lat == null || form.lng == null) {
      notify("err", "Cliquez sur la carte pour positionner le point.");
      return;
    }
    setSubmitting(true);
    try {
      const json = await apiJson<{ ok: boolean; space: SpaceRow }>("/api/spaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildBody(form)),
      });
      notify("ok", `« ${json.space.name} » ajouté à la carte.`);
      setForm(EMPTY_FORM);
      await reload();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de l'ajout.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(row: SpaceRow) {
    if (!window.confirm(`Supprimer « ${row.name} » de la carte ?`)) return;
    try {
      await apiJson(`/api/spaces/${row.id}`, { method: "DELETE" });
      notify("ok", `« ${row.name} » supprimé.`);
      setSpaces((r) => (r ? r.filter((x) => x.id !== row.id) : r));
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la suppression.");
    }
  }

  async function handleReset() {
    if (!window.confirm("Réinitialiser la base avec les 6 espaces de démo ?")) return;
    setResetting(true);
    try {
      await apiJson("/api/admin/reset", { method: "POST" });
      notify("ok", "Base réinitialisée avec les données de démo.");
      await reload();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la réinitialisation.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
      {/* ------------ liste ------------ */}
      <section>
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">Points sur la carte</h1>
            <p className="mt-1 text-sm text-muted">
              {rows.length} espace{rows.length > 1 ? "s" : ""} publié
              {rows.length > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={handleReset}
            disabled={resetting || dbMode !== "mongo"}
            className="btn-ghost px-4 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-40"
          >
            {resetting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <RefreshCcw size={14} />
            )}
            Réinitialiser la démo
          </button>
        </div>

        {spaces === null ? (
          <div className="-mx-5 sm:-mx-6">
            <SkeletonRows count={5} height={88} />
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            <AnimatePresence initial={false}>
              {rows.map((row) => (
                <motion.li
                  key={row.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-line/70"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={row.cover} alt={row.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-display text-[15px] font-bold text-ink">
                        {row.name}
                      </span>
                      <span className="shrink-0 rounded-full bg-azure/10 px-2 py-0.5 text-[10px] font-bold text-azure">
                        {row.category}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <MapPin size={11} className="text-steel" aria-hidden />
                      {row.city} · {row.district || "—"}
                      <span className="ml-1 hidden text-muted/60 sm:inline">
                        ({row.coords.lat.toFixed(3)}, {row.coords.lng.toFixed(3)})
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted">
                      <strong className="text-ink">{row.price.hour}€</strong>/h · {row.surface} m²
                      · {row.capacity} pers
                    </div>
                  </div>
                  <Link
                    href={`/espaces/${row.slug}`}
                    target="_blank"
                    className="hidden shrink-0 text-xs font-bold text-azure hover:underline sm:block"
                  >
                    Voir
                  </Link>
                  <button
                    onClick={() => setEditing(row)}
                    disabled={dbMode !== "mongo"}
                    aria-label={`Modifier ${row.name}`}
                    title="Modifier"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-azure hover:bg-azure/10 hover:text-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(row)}
                    disabled={dbMode !== "mongo"}
                    aria-label={`Supprimer ${row.name}`}
                    title="Supprimer"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 size={15} />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
            {rows.length === 0 && (
              <li className="card-surface">
                <EmptyState
                  icon={MapPinOff}
                  title="Aucun point sur la carte"
                  hint="Ajoutez un espace avec le formulaire ci-contre, ou réinitialisez la démo."
                />
              </li>
            )}
          </ul>
        )}
      </section>

      {/* ------------ formulaire de création ------------ */}
      <section className="lg:sticky lg:top-24 lg:self-start">
        <Panel
          title="Ajouter un point"
          icon={Plus}
          description="Cliquez sur la carte pour positionner l'espace, puis complétez la fiche."
        >
          <div className="h-[260px]">
            <MapPicker
              lat={form.lat}
              lng={form.lng}
              onPick={(lat, lng) => update({ lat, lng })}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <PositionHint lat={form.lat} lng={form.lng} />
            <SpaceFields form={form} update={update} />
            <button
              type="submit"
              disabled={submitting || dbMode !== "mongo"}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
              Publier le point sur la carte
            </button>
          </form>
        </Panel>
      </section>

      {/* ------------ modale édition ------------ */}
      <AnimatePresence>
        {editing && (
          <EditModal
            key={editing.id}
            row={editing}
            dbMode={dbMode}
            notify={notify}
            onClose={() => setEditing(null)}
            onSaved={(updated) => {
              setSpaces((r) =>
                r ? r.map((x) => (x.id === editing.id ? { ...x, ...updated } : x)) : r
              );
              setEditing(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
