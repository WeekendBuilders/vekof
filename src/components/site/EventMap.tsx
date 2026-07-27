import { useEffect, useRef } from "react";
import type * as LeafletNS from "leaflet";
type LeafletMap = LeafletNS.Map;
type LayerGroup = LeafletNS.LayerGroup;
type Circle = LeafletNS.Circle;
import "leaflet/dist/leaflet.css";
import type { DevEvent } from "@/lib/events";

type Props = {
  events: DevEvent[];
  center: { lat: number; lng: number };
  radiusKm?: number;
  selected?: string | null;
  onSelect?: (slug: string) => void;
  className?: string;
  zoom?: number;
};

export default function EventMap({ events, center, radiusKm, selected, onSelect, className, zoom = 11 }: Props) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const circleRef = useRef<Circle | null>(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !nodeRef.current || mapRef.current) return;
      const map = L.map(nodeRef.current, {
        center: [center.lat, center.lng],
        zoom,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
      });
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd",
      }).addTo(map);
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd",
        opacity: 0.55,
      }).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      // force layout after mount
      setTimeout(() => map.invalidateSize(), 50);
      renderMarkers(L);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layerRef.current = null;
      circleRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function renderMarkers(Lmod?: typeof LeafletNS) {
    const L = Lmod ?? (await import("leaflet")).default;
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    for (const e of events) {
      const active = selected === e.slug;
      const icon = L.divIcon({
        className: "",
        html: `<div class="devmet-pin ${active ? "is-active" : ""}"><span></span></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      const marker = L.marker([e.lat, e.lng], { icon, title: e.title }).addTo(layer);
      marker.bindTooltip(
        `<div class="devmet-tip"><strong>${e.title}</strong><br/>${e.host} · ${e.attendees} going</div>`,
        { direction: "top", offset: [0, -10], opacity: 1 },
      );
      marker.on("click", () => selectRef.current?.(e.slug));
    }

    if (radiusKm) {
      circleRef.current?.remove();
      circleRef.current = L.circle([center.lat, center.lng], {
        radius: radiusKm * 1000,
        color: "#ffffff",
        weight: 1,
        opacity: 0.35,
        fillColor: "#ffffff",
        fillOpacity: 0.04,
      }).addTo(map);
    } else {
      circleRef.current?.remove();
      circleRef.current = null;
    }
  }

  useEffect(() => {
    void renderMarkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events, selected, radiusKm, center.lat, center.lng]);

  useEffect(() => {
    mapRef.current?.flyTo([center.lat, center.lng], zoom, { duration: 0.8 });
  }, [center.lat, center.lng, zoom]);

  return <div ref={nodeRef} className={className ?? "h-full w-full"} />;
}
