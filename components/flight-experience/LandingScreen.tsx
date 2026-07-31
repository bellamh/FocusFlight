import type { FlightRoute } from "@/types/flight";

type LandingScreenProps = {
  journey: FlightRoute;
  task: string;
  durationMinutes: number;
  onStartAnother: () => void;
  onReturn: () => void;
};

export function LandingScreen({
  journey,
  task,
  durationMinutes,
  onStartAnother,
  onReturn,
}: LandingScreenProps) {
  const distanceKm = Math.round(
    Math.hypot(
      journey.destinationCoordinates[0] - journey.originCoordinates[0],
      journey.destinationCoordinates[1] - journey.originCoordinates[1],
    ) * 111,
  );

  return (
    <section className="overflow-hidden rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] p-8 text-[var(--text)] shadow-2xl md:p-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
            Arrival complete
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Welcome to {journey.destination}
          </h2>
          <p className="mt-5 text-lg text-[var(--muted)]">
            Your mission was completed with calm focus. The journey is over, and
            the destination is yours.
          </p>
        </div>

        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-6xl shadow-[0_0_0_12px_rgba(74,222,128,0.09)]">
          🛬
        </div>
      </div>

      <div className="mt-10 grid gap-5 rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/80 p-6 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            Mission
          </p>
          <p className="mt-3 text-lg font-semibold text-[var(--text)]">
            {task}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            Focus time
          </p>
          <p className="mt-3 text-lg font-semibold text-[var(--text)]">
            {durationMinutes} min
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            Route
          </p>
          <p className="mt-3 text-lg font-semibold text-[var(--text)]">
            {journey.originCode} → {journey.destinationCode}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            Distance
          </p>
          <p className="mt-3 text-lg font-semibold text-[var(--text)]">
            {distanceKm} km
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onStartAnother}
          className="rounded-full bg-[var(--text)] px-8 py-3 font-semibold text-[var(--background)] transition hover:opacity-90"
        >
          Start another journey
        </button>

        <button
          type="button"
          onClick={onReturn}
          className="rounded-full border border-[var(--accent)] px-8 py-3 font-semibold text-[var(--text)] transition hover:opacity-90"
        >
          Return to departure board
        </button>
      </div>
    </section>
  );
}
