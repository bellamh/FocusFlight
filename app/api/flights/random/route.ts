import { NextResponse } from "next/server";

import type { FlightRoute } from "@/types/flight";

const AVIATIONSTACK_BASE_URL = "http://api.aviationstack.com/v1";

type AviationstackError = {
  code?: string;
  message?: string;
  info?: string;
};

type AviationstackResponse<T> = {
  data?: T[];
  error?: AviationstackError;
};

type AviationstackFlight = {
  flight_status?: string | null;

  airline?: {
    name?: string | null;
    iata?: string | null;
  };

  flight?: {
    number?: string | null;
    iata?: string | null;
    icao?: string | null;
  };

  departure?: {
    airport?: string | null;
    iata?: string | null;
    scheduled?: string | null;
  };

  arrival?: {
    airport?: string | null;
    iata?: string | null;
    scheduled?: string | null;
  };
};

type AviationstackAirport = {
  airport_name?: string | null;
  iata_code?: string | null;
  latitude?: string | number | null;
  longitude?: string | number | null;
};

async function requestAviationstack<T>(
  endpoint: string,
  parameters: Record<string, string>,
): Promise<AviationstackResponse<T>> {
  const apiKey = process.env.AVIATIONSTACK_API_KEY;

  if (!apiKey) {
    throw new Error("AVIATIONSTACK_API_KEY is missing from .env.local.");
  }

  const url = new URL(`${AVIATIONSTACK_BASE_URL}/${endpoint}`);

  url.searchParams.set("access_key", apiKey);

  for (const [key, value] of Object.entries(parameters)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Aviationstack request failed with status ${response.status}.`,
    );
  }

  const result = (await response.json()) as AviationstackResponse<T>;

  if (result.error) {
    throw new Error(
      result.error.message ??
        result.error.info ??
        result.error.code ??
        "Aviationstack returned an error.",
    );
  }

  return result;
}

function isUsableFlight(flight: AviationstackFlight): boolean {
  return Boolean(
    flight.flight?.iata &&
    flight.airline?.name &&
    flight.departure?.airport &&
    flight.departure?.iata &&
    flight.arrival?.airport &&
    flight.arrival?.iata &&
    flight.departure.iata !== flight.arrival.iata,
  );
}

async function getAirportCoordinates(
  iataCode: string,
): Promise<[number, number] | null> {
  const result = await requestAviationstack<AviationstackAirport>("airports", {
    iata_code: iataCode,
    limit: "1",
  });

  const airport = result.data?.[0];

  if (
    airport?.latitude === null ||
    airport?.latitude === undefined ||
    airport.longitude === null ||
    airport.longitude === undefined
  ) {
    return null;
  }

  const latitude = Number(airport.latitude);
  const longitude = Number(airport.longitude);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  return [latitude, longitude];
}

export async function GET() {
  try {
    const randomOffset = Math.floor(Math.random() * 500);

    const flightsResponse = await requestAviationstack<AviationstackFlight>(
      "flights",
      {
        flight_status: "scheduled",
        limit: "25",
        offset: String(randomOffset),
      },
    );

    const usableFlights = flightsResponse.data?.filter(isUsableFlight) ?? [];

    if (usableFlights.length === 0) {
      return NextResponse.json(
        {
          error: "No usable scheduled flights were returned. Please try again.",
        },
        { status: 404 },
      );
    }

    const randomIndex = Math.floor(Math.random() * usableFlights.length);

    const selectedFlight = usableFlights[randomIndex];

    const originCode = selectedFlight.departure?.iata;
    const destinationCode = selectedFlight.arrival?.iata;

    if (!originCode || !destinationCode) {
      return NextResponse.json(
        {
          error: "The selected flight did not include valid airport codes.",
        },
        { status: 404 },
      );
    }

    const [originCoordinates, destinationCoordinates] = await Promise.all([
      getAirportCoordinates(originCode),
      getAirportCoordinates(destinationCode),
    ]);

    if (!originCoordinates || !destinationCoordinates) {
      return NextResponse.json(
        {
          error: "Airport coordinates were unavailable for this flight.",
        },
        { status: 404 },
      );
    }

    const journey: FlightRoute = {
      flightNumber:
        selectedFlight.flight?.iata ??
        selectedFlight.flight?.icao ??
        selectedFlight.flight?.number ??
        "Unknown",

      airlineName: selectedFlight.airline?.name ?? "Unknown airline",

      origin: selectedFlight.departure?.airport ?? "Unknown departure airport",

      originCode,
      originCoordinates,

      destination: selectedFlight.arrival?.airport ?? "Unknown arrival airport",

      destinationCode,
      destinationCoordinates,

      scheduledDeparture: selectedFlight.departure?.scheduled ?? null,

      scheduledArrival: selectedFlight.arrival?.scheduled ?? null,
    };

    return NextResponse.json(journey);
  } catch (error) {
    console.error("Journey API error:", error);

    const message =
      error instanceof Error ? error.message : "Unable to generate a journey.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
