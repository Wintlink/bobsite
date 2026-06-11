"use client";

import "leaflet/dist/leaflet.css";
import "./map-popup.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { spaces as allSpaces, type Space } from "@/lib/data";

const FRANCE_BOUNDS: L.LatLngBoundsExpression = [
  [42.3, -4.9],
  [51.2, 8.4],
];

/* ---- custom markers (teardrop pins, no external icon images) ---- */
function teardrop(color: string, size: number, ring: boolean) {
  return `
    <div class="pl-pin" style="width:${size}px;height:${size}px;">
      ${ring ? `<span class="pl-pin-ring"></span>` : ""}
      <svg viewBox="0 0 220 286" width="${size}" height="${size}" style="filter:drop-shadow(0 6px 6px rgba(33,48,62,.45));display:block">
        <path d="M110 278 C 58 206, 16 156, 16 102 a 94 94 0 1 1 188 0 C 204 156, 162 206, 110 278 Z" fill="${color}"/>
        <circle cx="110" cy="100" r="34" fill="#FBF7EF"/>
      </svg>
    </div>`;
}

function spaceIcon(active: boolean) {
  const size = active ? 48 : 38;
  return L.divIcon({
    html: teardrop(active ? "#3D84BA" : "#2B3D4F", size, active),
    className: "pl-divicon",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 6],
  });
}

/** Frame the view on the actual markers (falls back to France when empty). */
function FitToSpaces({ spaces }: { spaces: Space[] }) {
  const map = useMap();
  useEffect(() => {
    if (spaces.length > 0) {
      const bounds = L.latLngBounds(
        spaces.map((s) => [s.coords.lat, s.coords.lng] as [number, number])
      );
      map.fitBounds(bounds.pad(0.3), { maxZoom: 10 });
    } else {
      map.fitBounds(FRANCE_BOUNDS, { padding: [18, 18] });
    }
  }, [map, spaces]);
  return null;
}

/* ---- inline star row for the popup card ---- */
function PopupStars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span
      className="flex items-center gap-[2px]"
      role="img"
      aria-label={`Note ${rating.toFixed(1)} sur 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          className={i < rounded ? "text-star" : "text-ink/20"}
          fill={i < rounded ? "currentColor" : "none"}
          strokeWidth={i < rounded ? 0 : 1.6}
        />
      ))}
    </span>
  );
}

type Props = {
  spaces?: Space[];
  activeSlug?: string | null;
  onHover?: (slug: string | null) => void;
  onSelect?: (slug: string) => void;
  interactive?: boolean;
  className?: string;
};

export default function LeafletMap({
  spaces = allSpaces,
  activeSlug = null,
  onHover,
  onSelect,
  interactive = true,
  className,
}: Props) {
  return (
    <MapContainer
      bounds={FRANCE_BOUNDS}
      scrollWheelZoom={interactive}
      dragging={interactive}
      zoomControl={interactive}
      doubleClickZoom={interactive}
      className={className}
      style={{ height: "100%", width: "100%", background: "#cfe3f3" }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={20}
      />
      <FitToSpaces spaces={spaces} />

      {spaces.map((s) => (
        <Marker
          key={s.slug}
          position={[s.coords.lat, s.coords.lng]}
          icon={spaceIcon(activeSlug === s.slug)}
          zIndexOffset={activeSlug === s.slug ? 1000 : 0}
          title={s.name}
          riseOnHover
          eventHandlers={{
            mouseover: () => onHover?.(s.slug),
            mouseout: () => onHover?.(null),
            click: () => onSelect?.(s.slug),
          }}
        >
          <Popup className="pl-popup" autoPan>
            <article className="font-sans" aria-label={s.name}>
              {/* cover photo header */}
              <div className="relative h-28 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.cover}
                  alt={s.name}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-ink/30"
                  aria-hidden
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-navy backdrop-blur">
                  {s.category}
                </span>
                {/* match badge — leaves room for the circular close button */}
                <span className="absolute right-11 top-2.5 flex items-center gap-1 rounded-full bg-azure px-2 py-1 text-[10px] font-bold leading-none text-white shadow-soft">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  {s.match}%
                </span>
              </div>

              {/* body */}
              <div className="p-3.5 pt-3">
                <h3 className="font-display text-[15px] font-bold leading-snug text-ink">
                  {s.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-muted">
                  <MapPin size={11} className="shrink-0 text-steel" />
                  {s.city} · {s.district}
                </p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  <PopupStars rating={s.rating} />
                  <span className="text-[11.5px] font-bold tabular-nums text-ink">
                    {s.rating.toFixed(1)}
                  </span>
                  <span className="text-[11px] text-muted">
                    ({s.reviews} avis)
                  </span>
                </div>

                <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-[11.5px] text-muted">
                  <span>
                    <span className="font-bold tabular-nums text-ink">
                      {s.price.hour}€
                    </span>
                    /h
                  </span>
                  <span className="text-line">·</span>
                  <span>
                    <span className="font-bold tabular-nums text-ink">
                      {s.price.day}€
                    </span>
                    /j
                  </span>
                  <span className="text-line">·</span>
                  <span>
                    <span className="font-bold tabular-nums text-ink">
                      {s.price.month}€
                    </span>
                    /mois
                  </span>
                </p>

                <Link
                  href={`/espaces/${s.slug}`}
                  className="pl-popup-cta group mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-azure px-3 py-2.5 text-[12.5px] font-bold text-white shadow-soft transition-all duration-300 hover:bg-azure/90 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/60 focus-visible:ring-offset-2"
                >
                  Voir la fiche
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
