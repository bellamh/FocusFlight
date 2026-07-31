import dynamic from "next/dynamic";
import type { FlightRoute } from "@/types/flight";
import {
  getFlightPhase,
  getCurrentLocation,
  formatScheduledTime,
} from "./flightExperienceUtils";

const FlightMap = dynamic(() => import("../FlightMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center rounded-3xl bg-[var(--surface)]/10">
      <p className="text-[var(--muted)]">Preparing the flight map...</p>
    </div>
  ),
});

type InFlightPanelProps = {
  journey: FlightRoute;
  task: string;
  timer: ReturnType<typeof import("@/hooks/useFlightTimer").useFlightTimer>;
  onCancel: () => void;
};

export function InFlightPanel({
  journey,
  task,
  timer,
  onCancel,
}: InFlightPanelProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] p-6 text-[var(--text)] shadow-2xl md:p-8">
      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Live route
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[var(--text)]">
                {journey.originCode} → {journey.destinationCode}
              </h2>
            </div>

            <div className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-2 text-sm font-semibold text-[var(--ff-icy)]">
              {getFlightPhase(timer.progress)}
            </div>
          </div>

          <div className="mt-4">
            <FlightMap
              origin={journey.originCoordinates}
              destination={journey.destinationCoordinates}
              originCode={journey.originCode}
              destinationCode={journey.destinationCode}
              progress={timer.progress}
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
              Current mission
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--text)]">
              {task}
            </h2>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[var(--ff-dusk)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--ff-icy)] via-[var(--ff-cornflower)] to-[var(--ff-persian)] transition-all"
                style={{ width: `${Math.min(timer.progress, 100)}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
              <span>Journey progress</span>
              <span>{Math.round(timer.progress)}%</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Remaining
              </p>
              <p className="mt-3 font-mono text-5xl font-bold text-[var(--text)]">
                {timer.formattedTime}
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Phase
              </p>
              <p className="mt-3 text-2xl font-semibold text-[var(--text)]">
                {getFlightPhase(timer.progress)}
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Estimated arrival
                </p>
                <p className="mt-2 text-lg font-semibold text-[var(--text)]">
                  {formatScheduledTime(journey.scheduledArrival)}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Location
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--muted)]">
                  {getCurrentLocation(timer.progress)}
                </p>
              </div>
            </div>

            {timer.status === "paused" && (
              <p className="mt-5 rounded-full bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300">
                Your flight is paused.
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {timer.status === "flying" ? (
                <button
                  type="button"
                  onClick={timer.pause}
                  className="flex-1 rounded-full bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-400"
                >
                  Pause flight
                </button>
              ) : (
                <button
                  type="button"
                  onClick={timer.resume}
                  className="flex-1 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  Resume flight
                </button>
              )}

              <button
                type="button"
                onClick={onCancel}
                className="rounded-full border border-red-400/30 px-6 py-3 font-semibold text-red-300 transition hover:bg-red-500/10"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
