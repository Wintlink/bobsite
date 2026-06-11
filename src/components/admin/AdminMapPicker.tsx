"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

const FRANCE_CENTER: [number, number] = [46.6, 2.4];

const pickIcon = L.divIcon({
  html: `
    <svg viewBox="0 0 220 286" width="40" height="40" style="filter:drop-shadow(0 6px 6px rgba(33,48,62,.45));display:block">
      <path d="M110 278 C 58 206, 16 156, 16 102 a 94 94 0 1 1 188 0 C 204 156, 162 206, 110 278 Z" fill="#3D84BA"/>
      <circle cx="110" cy="100" r="34" fill="#FBF7EF"/>
    </svg>`,
  className: "pl-divicon",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

function ClickCatcher({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)));
    },
  });
  return null;
}

type Props = {
  lat: number | null;
  lng: number | null;
  onPick: (lat: number, lng: number) => void;
};

export default function AdminMapPicker({ lat, lng, onPick }: Props) {
  return (
    <MapContainer
      center={lat != null && lng != null ? [lat, lng] : FRANCE_CENTER}
      zoom={lat != null ? 11 : 5}
      scrollWheelZoom
      style={{ height: "100%", width: "100%", background: "#cfe3f3" }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={20}
      />
      <ClickCatcher onPick={onPick} />
      {lat != null && lng != null && (
        <Marker
          position={[lat, lng]}
          icon={pickIcon}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const p = (e.target as L.Marker).getLatLng();
              onPick(Number(p.lat.toFixed(5)), Number(p.lng.toFixed(5)));
            },
          }}
        />
      )}
    </MapContainer>
  );
}
