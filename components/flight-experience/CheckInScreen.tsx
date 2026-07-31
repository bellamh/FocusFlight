import type { BoardingPassInfo } from "./flightExperienceUtils";
import type { FlightRoute } from "@/types/flight";

type CheckInScreenProps = {
  journey: FlightRoute;
  boardingPassInfo: BoardingPassInfo | null;
  task: string;
  durationMinutes: number;
  setTask: (value: string) => void;
  setDurationMinutes: (value: number) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
};

export function CheckInScreen({
  journey,
  boardingPassInfo,
  task,
  durationMinutes,
  setTask,
  setDurationMinutes,
  onSubmit,
  onBack,
}: CheckInScreenProps) {
  return (
    <section className="rounded-[2rem] bg-[var(--surface)] p-7 text-[var(--text)] shadow-2xl md:p-10">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
      >
        ← Back to departure board
      </button>

      <div className="mb-10 rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)]/10 p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Boarding pass
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text)]">
              {journey.airlineName}
            </h2>
            <p className="mt-1 text-sm uppercase tracking-[0.35em] text-[var(--muted)]">
              Flight {journey.flightNumber}
            </p>
          </div>

          {boardingPassInfo && (
            <div className="rounded-3xl border border-[var(--surface)] bg-[var(--surface)]/10 p-4 text-right shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Boarding group
              </p>
              <p className="mt-2 text-3xl font-bold text-[var(--text)]">
                {boardingPassInfo.boardingGroup}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
                Boarding time
              </p>
              <p className="mt-1 font-semibold text-[var(--text)]">
                {boardingPassInfo.boardingTime}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-6 rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)] px-6 py-7 text-[var(--text)] md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              From
            </p>
            <p className="mt-2 text-4xl font-bold text-[var(--text)]">
              {journey.originCode}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">{journey.origin}</p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              To
            </p>
            <p className="mt-2 text-4xl font-bold text-[var(--text)]">
              {journey.destinationCode}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {journey.destination}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Terminal
            </p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">
              {boardingPassInfo?.terminal}
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Gate
            </p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">
              {boardingPassInfo?.gate}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Seat
            </p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">
              {boardingPassInfo?.seat}
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Flight
            </p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">
              {journey.flightNumber}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">
            Check in
          </p>
          <h2 className="mt-2 text-3xl font-bold">Prepare your mission</h2>
        </div>

        <p className="font-mono font-bold text-slate-500">
          {journey.flightNumber}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label htmlFor="task" className="mb-2 block text-sm font-semibold">
            What is your mission?
          </label>
          <input
            id="task"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Complete the product launch deck"
            className="w-full rounded-2xl border border-[var(--surface)] px-4 py-3 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]"
          />
        </div>

        <div>
          <label
            htmlFor="duration"
            className="mb-2 block text-sm font-semibold"
          >
            Focus time (minutes)
          </label>
          <input
            id="duration"
            type="number"
            min={5}
            max={180}
            step={5}
            value={durationMinutes}
            onChange={(event) => setDurationMinutes(Number(event.target.value))}
            className="w-full rounded-2xl border border-[var(--surface)] px-4 py-3 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]"
          />
        </div>

        <button
          type="submit"
          disabled={!task.trim()}
          className="w-full rounded-full bg-[var(--accent-strong)] px-6 py-4 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Begin journey
        </button>
      </form>
    </section>
  );
}
