"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, Marker as LeafletMarker, Polyline as LeafletPolyline } from "leaflet";
import { cn } from "@/lib/utils";

export interface MapMarkerItem {
  id: string;
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
  order?: number;
  color?: "coral" | "forest" | "butter" | "lavender" | "pink";
  active?: boolean;
  completed?: boolean;
  href?: string;
}

interface InteractiveMapProps {
  markers: MapMarkerItem[];
  showRouteLine?: boolean;
  center?: [number, number];
  zoom?: number;
  className?: string;
  heightClassName?: string;
  selectedId?: string | null;
  onMarkerClick?: (id: string) => void;
  onMapClick?: (coords: { lat: number; lng: number }) => void;
  fitBounds?: boolean;
  interactive?: boolean;
  userLocation?: { lat: number; lng: number } | null;
}

const PIN_COLORS: Record<NonNullable<MapMarkerItem["color"]>, string> = {
  coral: "#D97F66",
  forest: "#435C46",
  butter: "#D9BC4A",
  lavender: "#8E81AA",
  pink: "#D48B8E",
};

export function InteractiveMap({
  markers,
  showRouteLine = false,
  center = [38.7117, -9.1303],
  zoom = 15,
  className,
  heightClassName = "h-[420px]",
  selectedId,
  onMarkerClick,
  onMapClick,
  fitBounds = true,
  interactive = true,
  userLocation,
}: InteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerLayerRef = useRef<LeafletMarker[]>([]);
  const polylineRef = useRef<LeafletPolyline | null>(null);
  const userMarkerRef = useRef<LeafletMarker | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const onMarkerClickRef = useRef(onMarkerClick);
  const onMapClickRef = useRef(onMapClick);

  useEffect(() => {
    onMarkerClickRef.current = onMarkerClick;
    onMapClickRef.current = onMapClick;
  }, [onMarkerClick, onMapClick]);

  const markerKey = useMemo(
    () =>
      markers
        .map(
          (m) =>
            `${m.id}:${m.lat.toFixed(5)}:${m.lng.toFixed(5)}:${m.order ?? ""}:${m.active ? 1 : 0}:${m.completed ? 1 : 0}:${m.color ?? "coral"}`
        )
        .join("|"),
    [markers]
  );

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;
      // Load leaflet CSS dynamically once
      if (typeof document !== "undefined" && !document.getElementById("talefoot-leaflet-css")) {
        const link = document.createElement("link");
        link.id = "talefoot-leaflet-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        link.crossOrigin = "";
        document.head.appendChild(link);
      }

      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center,
        zoom,
        zoomControl: interactive,
        scrollWheelZoom: false,
        dragging: interactive,
        doubleClickZoom: interactive,
        attributionControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
      }).addTo(map);

      map.on("click", (e) => {
        if (onMapClickRef.current) {
          onMapClickRef.current({
            lat: Number(e.latlng.lat.toFixed(6)),
            lng: Number(e.latlng.lng.toFixed(6)),
          });
        }
      });

      mapRef.current = map;
      setMapReady(true);

      // Trigger layout resize once CSS finishes attaching
      window.setTimeout(() => {
        map.invalidateSize();
      }, 150);
    }

    initMap();

    return () => {
      cancelled = true;
      setMapReady(false);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markerLayerRef.current = [];
      polylineRef.current = null;
      userMarkerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapReady) return;
    let active = true;

    async function syncMarkers() {
      const map = mapRef.current;
      if (!map) return;
      const L = (await import("leaflet")).default;
      if (!active || !mapRef.current) return;

      // Clear previous markers & polyline
      markerLayerRef.current.forEach((m) => m.remove());
      markerLayerRef.current = [];
      if (polylineRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }

      if (showRouteLine && markers.length >= 2) {
        const latLngs: [number, number][] = markers.map((m) => [m.lat, m.lng]);
        polylineRef.current = L.polyline(latLngs, {
          color: "#435C46",
          weight: 3.5,
          opacity: 0.85,
          dashArray: "7 8",
          lineCap: "round",
        }).addTo(map);
      }

      markers.forEach((item) => {
        const isSelected = selectedId === item.id || item.active;
        const fill = item.completed ? "#435C46" : PIN_COLORS[item.color ?? "coral"];
        const badgeText = item.completed ? "✓" : item.order !== undefined ? String(item.order) : "●";
        const size = isSelected ? 40 : 34;

        const icon = L.divIcon({
          className: "talefoot-pin-icon",
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          popupAnchor: [0, -size / 2],
          html: `<div style="
            width:${size}px;
            height:${size}px;
            border-radius:9999px;
            background:${fill};
            border:3px solid #FAF7F0;
            color:#FAF7F0;
            display:flex;
            align-items:center;
            justify-content:center;
            font-weight:700;
            font-size:${isSelected ? 15 : 13}px;
            font-family:var(--font-plus-jakarta), sans-serif;
            box-shadow:${isSelected ? "0 0 0 5px rgba(217,127,102,0.28), 0 8px 18px rgba(32,40,32,0.34)" : "0 6px 14px rgba(32,40,32,0.28)"};
            transition:transform 0.15s ease;
            cursor:pointer;
          ">${badgeText}</div>`,
        });

        const marker = L.marker([item.lat, item.lng], { icon }).addTo(map);

        const safeLabel = item.label.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const safeSub = (item.sublabel ?? "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const linkHtml = item.href
          ? `<a href="${item.href}" style="display:inline-block;margin-top:8px;font-size:12px;font-weight:600;color:#435C46;text-decoration:underline;">Open trail →</a>`
          : "";

        marker.bindPopup(
          `<div style="padding:12px 14px;min-width:170px;max-width:230px;">
            <div style="font-family:Georgia,serif;font-weight:600;font-size:14px;color:#202820;line-height:1.3;">${safeLabel}</div>
            ${safeSub ? `<div style="margin-top:4px;font-size:12px;color:#525D50;line-height:1.35;">${safeSub}</div>` : ""}
            ${linkHtml}
          </div>`
        );

        marker.on("click", () => {
          onMarkerClickRef.current?.(item.id);
        });

        markerLayerRef.current.push(marker);
      });

      if (fitBounds && markers.length > 0) {
        if (markers.length === 1) {
          map.setView([markers[0].lat, markers[0].lng], Math.max(zoom, 13), {
            animate: false,
          });
        } else {
          const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng] as [number, number]));
          map.fitBounds(bounds, { padding: [46, 46], maxZoom: 15, animate: false });
        }
      }
    }

    syncMarkers();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, markerKey, selectedId, showRouteLine, fitBounds, zoom]);

  useEffect(() => {
    if (!mapReady) return;
    let active = true;
    async function syncUser() {
      const map = mapRef.current;
      if (!map) return;
      const L = (await import("leaflet")).default;
      if (!active || !mapRef.current) return;

      if (userMarkerRef.current) {
        userMarkerRef.current.remove();
        userMarkerRef.current = null;
      }
      if (!userLocation) return;

      const icon = L.divIcon({
        className: "talefoot-user-dot",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#202820;border:3px solid #E9D894;box-shadow:0 0 0 6px rgba(233,216,148,0.45);"></div>`,
      });
      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], { icon })
        .addTo(map)
        .bindPopup(`<div style="padding:8px 10px;font-size:12px;font-weight:600;color:#202820;">Your current location (not stored)</div>`);
    }
    syncUser();
    return () => {
      active = false;
    };
  }, [mapReady, userLocation]);

  return (
    <div
      className={cn(
        "talefoot-map relative overflow-hidden rounded-2xl border border-[#202820]/15 bg-[#EAE4D6] shadow-[0_14px_34px_-18px_rgba(32,40,32,0.28)]",
        heightClassName,
        className
      )}
    >
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive trail map" />
    </div>
  );
}
