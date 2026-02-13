"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import Link from "next/link";
import type { Lugar } from "@/lib/places";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((m) => m.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((m) => m.Popup),
  { ssr: false }
);

interface MapaViewProps {
  lugares: Lugar[];
}

function Markers({ lugares }: { lugares: Lugar[] }) {
  return (
    <>
      {lugares.map((lugar) => (
        <Marker key={lugar.id} position={[lugar.lat, lugar.lng]}>
          <Popup>
            <div className="p-1 min-w-[140px]">
              <p className="font-bold text-[#171717]">{lugar.nombre}</p>
              <Link
                href={`/plan/${lugar.id}`}
                className="text-sm font-semibold text-[#FF6B00] hover:underline"
              >
                Ver plan →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export default function MapaView({ lugares }: MapaViewProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const L = require("leaflet");
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });
  }, []);

  return (
    <div className="h-full w-full min-h-[400px] rounded-2xl overflow-hidden border border-amber-100 dark:border-stone-700 bg-amber-50/50 dark:bg-stone-900/80 [&_.leaflet-container]:z-0">
      <MapContainer
        center={[10.9878, -74.788]}
        zoom={13}
        className="h-full w-full"
        style={{ minHeight: "400px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Markers lugares={lugares} />
      </MapContainer>
    </div>
  );
}
