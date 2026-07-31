import type { FlightRoute } from "@/types/flight";

type FlightApiError = {
  error: string;
};

export async function getJourney(): Promise<FlightRoute> {
  const response = await fetch("/api/flights/random", {
    method: "GET",
    cache: "no-store",
  });

  const data = (await response.json()) as FlightRoute | FlightApiError;

  if (!response.ok) {
    const message =
      "error" in data ? data.error : "Unable to generate a journey.";

    throw new Error(message);
  }

  return data as FlightRoute;
}
