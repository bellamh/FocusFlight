import type { JourneyStats } from "./flightExperienceUtils";

type StatsDashboardProps = {
  stats: JourneyStats;
  onBack: () => void;
};

export function StatsDashboard({ stats, onBack }: StatsDashboardProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] p-8 text-[var(--text)] shadow-2xl md:p-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Statistics dashboard
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Your travel productivity is taking shape.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Every completed flight becomes a landmark in your focus journey.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-[var(--accent)] px-6 py-3 font-semibold text-[var(--text)] transition hover:opacity-90"
        >
          Back to passport
        </button>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Flights completed", value: stats.totalFlights },
            { label: "Countries visited", value: stats.countriesVisited },
            { label: "Cities unlocked", value: stats.citiesUnlocked },
            { label: "Hours focused", value: `${stats.hoursFocused}h` },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-[1.5rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-5"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                {metric.label}
              </p>
              <p className="mt-3 text-3xl font-semibold text-[var(--text)]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                Virtual miles
              </p>
              <p className="mt-2 text-3xl font-semibold text-[var(--text)]">
                {stats.totalVirtualMiles} km
              </p>
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-200">
              +{stats.currentStreak} day streak
            </div>
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-[var(--surface)] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_55%)] p-5">
            <div className="relative h-56 overflow-hidden rounded-[1.25rem] border border-[var(--surface)] bg-[var(--surface)]/60">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_rgba(56,189,248,0.25),_transparent_18%),radial-gradient(circle_at_70%_25%,_rgba(74,222,128,0.2),_transparent_20%),linear-gradient(135deg,rgba(15,23,42,0.8),rgba(2,6,23,0.95))]" />
              <div className="absolute left-[15%] top-[28%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_0_8px_rgba(34,211,238,0.15)]" />
              <div className="absolute left-[48%] top-[38%] h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_0_8px_rgba(74,222,128,0.15)]" />
              <div className="absolute left-[72%] top-[22%] h-3 w-3 rounded-full bg-fuchsia-300 shadow-[0_0_0_8px_rgba(192,132,252,0.15)]" />
              <div className="absolute left-[30%] top-[70%] h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_0_8px_rgba(250,204,21,0.15)]" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--surface)] bg-[var(--surface)]/50 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Longest streak
                </p>
                <p className="mt-2 text-2xl font-semibold text-[var(--text)]">
                  {stats.longestFocusStreak} days
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--surface)] bg-[var(--surface)]/50 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Avg. session
                </p>
                <p className="mt-2 text-2xl font-semibold text-[var(--text)]">
                  {stats.averageSessionDuration} min
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
