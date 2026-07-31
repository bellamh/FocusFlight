"use client";

import Image from "next/image";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";

import { useFlightTimer } from "@/hooks/useFlightTimer";
import { getJourney } from "@/services/flightService";
import type { FlightRoute } from "@/types/flight";
import {
  BoardingPassInfo,
  JourneyLogEntry,
  PlanningScreen,
  computeStats,
  generateBoardingPassInfo,
  getAchievements,
} from "./flight-experience/flightExperienceUtils";
import { AchievementsPanel } from "./flight-experience/AchievementsPanel";
import { CheckInScreen } from "./flight-experience/CheckInScreen";
import { DepartureScreen } from "./flight-experience/DepartureScreen";
import { InFlightPanel } from "./flight-experience/InFlightPanel";
import { LandingScreen } from "./flight-experience/LandingScreen";
import { PassportSection } from "./flight-experience/PassportSection";
import { StatsDashboard } from "./flight-experience/StatsDashboard";
import { TakeoffScreen } from "./flight-experience/TakeoffScreen";

const takeoffSequence = [
  "Boarding Complete",
  "Cabin Doors Closed",
  "Taxiing to Runway",
  "Cleared for Takeoff",
];

export default function FlightExperience() {
  const [task, setTask] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [planningScreen, setPlanningScreen] =
    useState<PlanningScreen>("departure");
  const [takeoffIndex, setTakeoffIndex] = useState(0);
  const [stampVisible, setStampVisible] = useState(false);
  const [journeyLog, setJourneyLog] = useState<JourneyLogEntry[]>([]);

  const [journey, setJourney] = useState<FlightRoute | null>(null);
  const [loadingJourney, setLoadingJourney] = useState(true);
  const [journeyError, setJourneyError] = useState("");

  const timer = useFlightTimer();

  useEffect(() => {
    void loadJourney();
  }, []);

  async function loadJourney() {
    try {
      setLoadingJourney(true);
      setJourneyError("");

      const newJourney = await getJourney();
      setJourney(newJourney);
      setPlanningScreen("departure");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to generate your journey.";
      setJourneyError(message);
    } finally {
      setLoadingJourney(false);
    }
  }

  function handleStartFlight(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!task.trim() || !journey) {
      return;
    }

    setPlanningScreen("takeoff");
    setTakeoffIndex(0);
  }

  function handleCancelFlight() {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this journey?",
    );

    if (!confirmed) {
      return;
    }

    timer.cancel();
    setPlanningScreen("departure");
    setTakeoffIndex(0);
  }

  const handleLandingComplete = useCallback(() => {
    if (!journey) {
      return;
    }

    const distanceKm = Math.round(
      Math.hypot(
        journey.destinationCoordinates[0] - journey.originCoordinates[0],
        journey.destinationCoordinates[1] - journey.originCoordinates[1],
      ) * 111,
    );

    const completedEntry: JourneyLogEntry = {
      airlineName: journey.airlineName,
      flightNumber: journey.flightNumber,
      originCode: journey.originCode,
      destinationCode: journey.destinationCode,
      destinationName: journey.destination,
      completedAt: new Date().toISOString(),
      durationMinutes,
      distanceKm,
      mission: task.trim() || "Focused session",
      success: true,
    };

    setJourneyLog((currentLog) => [completedEntry, ...currentLog]);
    setPlanningScreen("landing");
    setStampVisible(false);
  }, [durationMinutes, journey, task]);

  async function handleNewJourney() {
    timer.reset();
    setTask("");
    setPlanningScreen("departure");
    setTakeoffIndex(0);
    setStampVisible(false);
    await loadJourney();
  }

  useEffect(() => {
    if (planningScreen !== "takeoff") {
      return;
    }

    if (takeoffIndex >= takeoffSequence.length) {
      const transitionId = window.setTimeout(() => {
        timer.start(durationMinutes);
        setPlanningScreen("departure");
        setTakeoffIndex(0);
      }, 0);

      return () => window.clearTimeout(transitionId);
    }

    const timeoutId = window.setTimeout(() => {
      setTakeoffIndex((currentIndex) => currentIndex + 1);
    }, 1400);

    return () => window.clearTimeout(timeoutId);
  }, [planningScreen, takeoffIndex, durationMinutes, timer]);

  useEffect(() => {
    if (timer.status !== "landed") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      handleLandingComplete();
    }, 350);

    return () => window.clearTimeout(timeoutId);
  }, [handleLandingComplete, timer.status]);

  useEffect(() => {
    if (planningScreen !== "landing") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setStampVisible(true);
      setPlanningScreen("passport");
    }, 1200);

    return () => window.clearTimeout(timeoutId);
  }, [planningScreen]);

  const boardingPassInfo = useMemo<BoardingPassInfo | null>(() => {
    if (!journey) {
      return null;
    }

    return generateBoardingPassInfo(journey.scheduledDeparture);
  }, [journey]);

  const stats = useMemo(
    () => computeStats(journeyLog, durationMinutes),
    [journeyLog, durationMinutes],
  );
  const achievements = useMemo(() => getAchievements(stats), [stats]);
  const takeoffMessage =
    takeoffSequence[Math.min(takeoffIndex, takeoffSequence.length - 1)];

  return (
    <main className="min-h-screen bg-[var(--background)] px-5 py-8 text-[var(--text)] md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image
              src="/focusflightlogo.png"
              alt="FocusFlight logo"
              width={48}
              height={48}
              className="h-12 w-auto rounded-xl"
            />
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                Every task is a destination.
              </h1>
            </div>
          </div>

          <p className="hidden max-w-sm text-right text-sm leading-6 text-[var(--muted)] md:block">
            Choose a real flight and remain focused until you reach your
            destination.
          </p>
        </header>

        {loadingJourney && (
          <section className="flex min-h-[500px] items-center justify-center rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)]">
            <div className="text-center">
              <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-[var(--muted)] border-t-[var(--accent)]" />
              <p className="font-semibold">
                Searching today&apos;s departures...
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Finding a real scheduled flight
              </p>
            </div>
          </section>
        )}

        {!loadingJourney && journeyError && (
          <section className="rounded-[2rem] border border-red-900 bg-red-950/40 p-10 text-center">
            <p className="text-lg font-semibold text-red-300">
              We couldn&apos;t find a departure.
            </p>
            <p className="mt-2 text-sm text-red-400">{journeyError}</p>
            <button
              type="button"
              onClick={() => void loadJourney()}
              className="mt-6 rounded-full bg-[var(--ff-persian)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Try again
            </button>
          </section>
        )}

        {!loadingJourney && journey && (
          <>
            {timer.status === "planning" && planningScreen === "departure" && (
              <DepartureScreen
                journey={journey}
                onAnotherFlight={() => void loadJourney()}
                onBoardFlight={() => setPlanningScreen("check-in")}
              />
            )}

            {timer.status === "planning" && planningScreen === "check-in" && (
              <CheckInScreen
                journey={journey}
                boardingPassInfo={boardingPassInfo}
                task={task}
                durationMinutes={durationMinutes}
                setTask={setTask}
                setDurationMinutes={setDurationMinutes}
                onSubmit={handleStartFlight}
                onBack={() => setPlanningScreen("departure")}
              />
            )}

            {timer.status === "planning" && planningScreen === "takeoff" && (
              <TakeoffScreen
                takeoffMessage={takeoffMessage}
                onCancel={handleCancelFlight}
                onReturn={() => {
                  setPlanningScreen("departure");
                  setTakeoffIndex(0);
                }}
              />
            )}

            {(timer.status === "flying" || timer.status === "paused") && (
              <InFlightPanel
                journey={journey}
                task={task}
                timer={timer}
                onCancel={handleCancelFlight}
              />
            )}

            {planningScreen === "landing" && (
              <LandingScreen
                journey={journey}
                task={task}
                durationMinutes={durationMinutes}
                onStartAnother={() => void handleNewJourney()}
                onReturn={() => {
                  setPlanningScreen("departure");
                  setTakeoffIndex(0);
                }}
              />
            )}

            {planningScreen === "passport" && (
              <PassportSection
                journey={journey}
                stampVisible={stampVisible}
                journeyLog={journeyLog}
                onNewJourney={() => void handleNewJourney()}
                onBackToBoard={() => {
                  setPlanningScreen("departure");
                  setTakeoffIndex(0);
                  setStampVisible(false);
                }}
                onViewStats={() => setPlanningScreen("stats")}
                onViewAchievements={() => setPlanningScreen("achievements")}
              />
            )}

            {planningScreen === "stats" && (
              <StatsDashboard
                stats={stats}
                onBack={() => setPlanningScreen("passport")}
              />
            )}
            {planningScreen === "achievements" && (
              <AchievementsPanel
                achievements={achievements}
                onBack={() => setPlanningScreen("passport")}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
