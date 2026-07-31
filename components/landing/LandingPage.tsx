import Image from "next/image";

import { SectionCard } from "./SectionCard";

const highlights = [
  "Real scheduled flights from around the world",
  "Personalized focus missions",
  "Immersive journey from boarding to landing",
  "Passport-inspired session recap with insights",
];

const journeyStages = [
  { name: "Check-in", detail: "Prepare your mission" },
  { name: "Boarding", detail: "Eliminate distractions" },
  { name: "Takeoff", detail: "Begin your focus session" },
  { name: "Cruising", detail: "Stay on track with subtle progress updates" },
  {
    name: "Landing",
    detail: "Complete your mission and celebrate your arrival",
  },
];

interface LandingPageProps {
  onEnterJourney: () => void;
}

export default function LandingPage({ onEnterJourney }: LandingPageProps) {
  return (
    <main className="min-h-screen bg-[var(--background)] px-5 py-8 text-[var(--text)] md:px-10 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)]/80 p-8 shadow-2xl shadow-black/20 backdrop-blur md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <Image
                src="/focusflightlogo.png"
                alt="FocusFlight logo"
                width={80}
                height={80}
                className="h-16 w-16 rounded-2xl object-cover shadow-lg shadow-black/20 md:h-20 md:w-20"
              />
              <div>
                <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                  FocusFlight
                </h1>
                <p className="mt-3 text-2xl font-semibold text-[var(--ff-icy)] md:text-3xl">
                  Turn every focus session into a journey.
                </p>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  FocusFlight transforms deep work into an immersive flight
                  experience. Pair a real scheduled flight with your most
                  important task and progress through check-in, boarding,
                  takeoff, cruising, and landing—all while staying focused on
                  what matters.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <button
                type="button"
                onClick={onEnterJourney}
                className="rounded-full bg-[var(--ff-persian)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Start your journey
              </button>
              <a
                href="#about"
                className="rounded-full border border-[var(--surface)] px-6 py-3 text-center font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                Learn more
              </a>
            </div>
          </div>
        </header>

        <section id="about" className="grid gap-6 lg:grid-cols-2">
          <SectionCard
            eyebrow="Designed for immersive focus"
            title="Productivity that feels like traveling."
            description="Instead of staring at another timer, FocusFlight creates a calm, travel-inspired environment that gives every work session a destination. Every flight becomes a mission, helping you stay motivated from departure to arrival."
          />

          <SectionCard eyebrow="At a glance" title="" tone="highlight">
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[var(--text)]/90">
              {highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </SectionCard>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <SectionCard
            eyebrow="Real flights. Real progress."
            title="Choose your destination"
            description="Select a real commercial flight and pair it with your current task. Your flight becomes the timeline for your focus session, making progress feel meaningful instead of repetitive."
          />

          <SectionCard
            eyebrow="Stay engaged, not distracted"
            title="A guided travel experience"
            description="Move naturally through each stage of the journey."
          >
            <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--muted)]">
              {journeyStages.map((stage) => (
                <li key={stage.name}>
                  <span className="font-semibold text-[var(--text)]">
                    {stage.name}
                  </span>{" "}
                  — {stage.detail}
                </li>
              ))}
            </ul>
          </SectionCard>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionCard
            eyebrow="Every journey tells a story"
            title="Your personal passport"
            description="Finish each session with a beautifully designed passport entry featuring your completed mission, flight information, focus time, productivity statistics, and travel history as you build your collection of completed journeys."
          />

          <SectionCard
            eyebrow="A different way to focus"
            title=""
            tone="highlight"
          >
            <p className="mt-4 text-xl leading-8 text-[var(--text)]">
              Most productivity apps ask you to complete another timer.
            </p>
            <p className="mt-4 text-lg leading-8 text-[var(--text)]/90">
              FocusFlight gives you somewhere to go. Because every task deserves
              a destination.
            </p>
          </SectionCard>
        </section>
      </div>
    </main>
  );
}
