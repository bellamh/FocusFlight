type TakeoffScreenProps = {
  takeoffMessage: string;
  onCancel: () => void;
  onReturn: () => void;
};

export function TakeoffScreen({
  takeoffMessage,
  onCancel,
  onReturn,
}: TakeoffScreenProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)]/95 p-10 shadow-2xl">
      <div className="mb-10 flex flex-col items-center gap-5 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
          Takeoff sequence
        </p>
        <h2 className="text-4xl font-bold leading-tight text-[var(--text)]">
          Preparing for departure
        </h2>
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          Your flight is clearing the gate, taxiing to the runway, and getting
          ready to lift off. The mission begins shortly.
        </p>
      </div>

      <div className="rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)] p-8 shadow-inner">
        <div className="flex flex-col items-center gap-8">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[var(--ff-deep)] text-5xl shadow-[0_0_0_10px_rgba(56,189,248,0.12)]">
            <span className="animate-bounce">✈️</span>
          </div>

          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[var(--muted)]">
              In-flight update
            </p>
            <p className="text-3xl font-semibold text-[var(--text)]">
              {takeoffMessage}
            </p>
            <p className="text-sm text-[var(--muted)]">
              Stay settled — your productivity flight is on its way.
            </p>
          </div>
        </div>
        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-[var(--surface)] bg-[var(--surface)]/95 px-5 py-5">
          <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            <span>Runway</span>
            <span>Engine check</span>
          </div>

          <div className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--ff-dusk)]">
            <div className="absolute left-0 top-0 h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]/60" />
          </div>

          <div className="mt-6 flex flex-col gap-3 text-sm text-[var(--muted)] sm:flex-row sm:justify-between">
            <span>Cabin pressurized</span>
            <span>Systems nominal</span>
            <span>Departure ready</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:opacity-90"
          >
            Abort takeoff
          </button>

          <button
            type="button"
            onClick={onReturn}
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
          >
            Return to departure board
          </button>
        </div>
      </div>
    </section>
  );
}
