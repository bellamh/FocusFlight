import type { AchievementItem } from "./flightExperienceUtils";

type AchievementsPanelProps = {
  achievements: AchievementItem[];
  onBack: () => void;
};

export function AchievementsPanel({
  achievements,
  onBack,
}: AchievementsPanelProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-deep)] via-[var(--ff-dusk)] to-[var(--ff-persian)] p-8 text-[var(--text)] shadow-2xl md:p-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-fuchsia-400">
            Achievements
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Travel-inspired milestones await.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Unlock badges by staying consistent and collecting more
            destinations.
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

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`rounded-[1.75rem] border p-6 ${achievement.unlocked ? "border-emerald-400/30 bg-emerald-500/10" : "border-[var(--surface)] bg-[var(--surface)]/70"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--ff-deep)]/60 text-2xl">
                {achievement.icon}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${achievement.unlocked ? "bg-emerald-500/20 text-emerald-200" : "bg-[var(--ff-deep)] text-[var(--muted)]"}`}
              >
                {achievement.unlocked ? "Unlocked" : "Locked"}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold text-[var(--text)]">
              {achievement.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {achievement.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
