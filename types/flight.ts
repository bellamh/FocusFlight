export type Coordinates = [number, number];

export type FlightStatus = "planning" | "flying" | "paused" | "landed";

export type FlightRoute = {
  flightNumber: string;
  airlineName: string;

  origin: string;
  originCode: string;
  originCoordinates: Coordinates;

  destination: string;
  destinationCode: string;
  destinationCoordinates: Coordinates;

  scheduledDeparture: string | null;
  scheduledArrival: string | null;
};
