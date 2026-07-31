import type { JourneyLogEntry } from "./flightExperienceUtils";
import { formatLogDate, getCountryFlag } from "./flightExperienceUtils";
import type { FlightRoute } from "@/types/flight";

type PassportSectionProps = {
  journey: FlightRoute;
  stampVisible: boolean;
  journeyLog: JourneyLogEntry[];
  onNewJourney: () => void;
  onBackToBoard: () => void;
  onViewStats: () => void;
  onViewAchievements: () => void;
};

export function PassportSection({
  journey,
  stampVisible,
  journeyLog,
  onNewJourney,
  onBackToBoard,
  onViewStats,
  onViewAchievements,
}: PassportSectionProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] p-8 text-[var(--text)] shadow-2xl md:p-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--ff-icy)]">
            Passport stamp
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Your journey is now part of your passport.
          </h2>
          <p className="mt-5 text-lg text-[var(--muted)]">
            Every completed focus session becomes another stamp in your travel
            collection.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)]/80 p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Destination
              </p>
              <p className="mt-2 text-2xl font-semibold text-[var(--text)]">
                {journey.destination}
              </p>
            </div>
            <div className="text-4xl">
              {getCountryFlag(journey.destination)}
            </div>
          </div>

          <div
            className={`mt-8 rounded-[1.5rem] border border-amber-400/20 bg-amber-500/10 p-6 text-center transition-all duration-700 ${stampVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
          >
            <div className="mb-4 text-5xl">
              {getCountryFlag(journey.destination)}
            </div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-200">
              Official Entry Stamp
            </p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text)]">
              {journey.destination}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Airport: {journey.destinationCode}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Flight: {journey.flightNumber}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Date:{" "}
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onViewStats}
          className="rounded-full bg-[var(--accent)] px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          View statistics
        </button>

        <button
          type="button"
          onClick={onViewAchievements}
          className="rounded-full border border-[var(--accent)] px-8 py-3 font-semibold text-[var(--text)] transition hover:opacity-90"
        >
          View achievements
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onNewJourney}
          className="rounded-full bg-[var(--text)] px-8 py-3 font-semibold text-[var(--background)] transition hover:opacity-90"
        >
          Continue exploring
        </button>

        <button
          type="button"
          onClick={onBackToBoard}
          className="rounded-full border border-[var(--surface)] px-8 py-3 font-semibold text-[var(--text)] transition hover:opacity-90"
        >
          Back to departure board
        </button>
      </div>

      <div className="mt-10 rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
              Journey log
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[var(--text)]">
              Your recent flights
            </h3>
          </div>
          <div className="rounded-full border border-[var(--surface)] px-3 py-1 text-sm text-[var(--muted)]">
            {journeyLog.length} entries
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {journeyLog.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">
              Your completed journeys will appear here as a living log.
            </p>
          ) : (
            journeyLog.map((entry, index) => (
              <div
                key={`${entry.flightNumber}-${index}`}
                className="rounded-[1.25rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">
                      {entry.airlineName} • {entry.flightNumber}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {entry.originCode} → {entry.destinationCode}
                    </p>
                  </div>

                  <div className="text-sm text-[var(--muted)]">
                    <p>{formatLogDate(entry.completedAt)}</p>
                    <p>
                      {entry.durationMinutes} min •{" "}
                      {entry.success ? "Completed" : "Cancelled"}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-2 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
                  <p>Mission: {entry.mission}</p>
                  <p className="text-[var(--muted)]">
                    {entry.originCode} → {entry.destinationCode}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
