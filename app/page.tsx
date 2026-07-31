"use client";

import { useState } from "react";

import FlightExperience from "@/components/FlightExperience";
import LandingPage from "@/components/landing/LandingPage";

export default function Home() {
  const [showFlightExperience, setShowFlightExperience] = useState(false);

  if (showFlightExperience) {
    return (
      <div className="min-h-screen bg-[var(--background)]">
        <div className="mx-auto flex max-w-6xl justify-end px-5 pt-5 md:px-10">
          <button
            type="button"
            onClick={() => setShowFlightExperience(false)}
            className="rounded-full border border-[var(--surface)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            Back to overview
          </button>
        </div>
        <FlightExperience />
      </div>
    );
  }

  return <LandingPage onEnterJourney={() => setShowFlightExperience(true)} />;
}
