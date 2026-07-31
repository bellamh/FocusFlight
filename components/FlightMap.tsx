"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import type { Coordinates } from "@/types/flight";

type FlightMapProps = {
  origin: Coordinates;
  destination: Coordinates;
  originCode: string;
  destinationCode: string;
  progress: number;
};

type MapControllerProps = {
  origin: Coordinates;
  destination: Coordinates;
};

function MapController({ origin, destination }: MapControllerProps) {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds([
      L.latLng(origin[0], origin[1]),
      L.latLng(destination[0], destination[1]),
    ]);

    map.fitBounds(bounds, {
      padding: [60, 60],
    });
  }, [map, origin, destination]);

  return null;
}

function calculatePlanePosition(
  origin: Coordinates,
  destination: Coordinates,
  progress: number,
): Coordinates {
  const percentage = Math.min(Math.max(progress, 0), 100) / 100;

  const latitude = origin[0] + (destination[0] - origin[0]) * percentage;

  const longitude = origin[1] + (destination[1] - origin[1]) * percentage;

  return [latitude, longitude];
}

export default function FlightMap({
  origin,
  destination,
  originCode,
  destinationCode,
  progress,
}: FlightMapProps) {
  const planePosition = calculatePlanePosition(origin, destination, progress);

  const planeIcon = useMemo(
    () =>
      L.divIcon({
        className: "flight-plane-icon",
        html: `
          <div
            style="
              font-size: 30px;
              line-height: 30px;
              filter: drop-shadow(0 3px 3px rgba(0, 0, 0, 0.35));
            "
          >
            ✈️
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      }),
    [],
  );

  return (
    <div className="h-[400px] w-full overflow-hidden rounded-3xl border border-[var(--surface)]">
      <MapContainer
        center={origin}
        zoom={4}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController origin={origin} destination={destination} />

        <Polyline
          positions={[origin, destination]}
          pathOptions={{
            color: "#2563eb",
            weight: 4,
            dashArray: "10 10",
          }}
        />

        <CircleMarker
          center={origin}
          radius={8}
          pathOptions={{
            color: "#0f172a",
            fillColor: "#ffffff",
            fillOpacity: 1,
            weight: 3,
          }}
        >
          <Popup>Departure: {originCode}</Popup>
        </CircleMarker>

        <CircleMarker
          center={destination}
          radius={8}
          pathOptions={{
            color: "#0f172a",
            fillColor: "#ffffff",
            fillOpacity: 1,
            weight: 3,
          }}
        >
          <Popup>Destination: {destinationCode}</Popup>
        </CircleMarker>

        <Marker position={planePosition} icon={planeIcon} interactive={false} />
      </MapContainer>
    </div>
  );
}
