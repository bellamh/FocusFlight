import type { FlightRoute } from "@/types/flight";
import {
  getFlightStatus,
  getStatusStyles,
  getAirlineInitials,
  formatScheduledTime,
} from "./flightExperienceUtils";

type DepartureScreenProps = {
  journey: FlightRoute;
  onAnotherFlight: () => void;
  onBoardFlight: () => void;
};

export function DepartureScreen({
  journey,
  onAnotherFlight,
  onBoardFlight,
}: DepartureScreenProps) {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] shadow-2xl">
      <div className="border-b border-[var(--surface)] px-6 py-6 md:px-10 md:py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[var(--ff-dusk)] text-xl font-bold text-[var(--text)] shadow-lg shadow-[var(--ff-deep)]/20">
              {getAirlineInitials(journey.airlineName)}
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Airline
              </p>
              <p className="mt-2 text-lg font-semibold text-[var(--text)]">
                {journey.airlineName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`h-3.5 w-3.5 rounded-full animate-pulse ${getStatusStyles(getFlightStatus(journey.scheduledDeparture)).text} ${getStatusStyles(getFlightStatus(journey.scheduledDeparture)).ring}`}
            />
            <span
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${getStatusStyles(getFlightStatus(journey.scheduledDeparture)).text} ${getStatusStyles(getFlightStatus(journey.scheduledDeparture)).bg}`}
            >
              {getFlightStatus(journey.scheduledDeparture)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 px-6 py-10 md:grid-cols-[1fr_auto_1fr] md:items-center md:px-10 md:py-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Departure
          </p>
          <p className="mt-3 text-6xl font-bold tracking-tight text-[var(--text)] md:text-8xl">
            {journey.originCode}
          </p>
          <p className="mt-3 max-w-sm text-[var(--muted)]">{journey.origin}</p>
          <p className="mt-5 font-mono text-lg text-[var(--muted)]">
            {formatScheduledTime(journey.scheduledDeparture)}
          </p>
        </div>

        <div className="flex items-center gap-4 md:flex-col">
          <div className="h-px flex-1 bg-[var(--surface)] md:h-24 md:w-px md:flex-none" />
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 text-3xl"
            aria-hidden="true"
          >
            ✈
          </div>
          <div className="h-px flex-1 bg-[var(--surface)] md:h-24 md:w-px md:flex-none" />
        </div>

        <div className="text-left md:text-right">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Arrival
          </p>
          <p className="mt-3 text-6xl font-bold tracking-tight text-[var(--text)] md:text-8xl">
            {journey.destinationCode}
          </p>
          <p className="mt-3 md:ml-auto md:max-w-sm text-[var(--muted)]">
            {journey.destination}
          </p>
          <p className="mt-5 font-mono text-lg text-[var(--muted)]">
            {formatScheduledTime(journey.scheduledArrival)}
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--surface)] bg-[var(--surface)]/10 px-6 py-6 md:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
              Flight
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[var(--ff-icy)]">
              {journey.flightNumber}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onAnotherFlight}
              className="rounded-full border border-[var(--surface)] bg-[var(--surface)]/30 px-6 py-3 font-semibold text-[var(--text)] transition hover:opacity-90"
            >
              Another flight
            </button>
            <button
              type="button"
              onClick={onBoardFlight}
              className="rounded-full bg-[var(--accent)] px-8 py-3 font-bold text-white transition hover:opacity-90"
            >
              Board flight
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
