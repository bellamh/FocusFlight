"use client";

import { useEffect, useMemo, useState } from "react";
import type { FlightStatus } from "@/types/flight";

type UseFlightTimerReturn = {
  status: FlightStatus;
  secondsRemaining: number;
  progress: number;
  formattedTime: string;

  start: (durationMinutes: number) => void;
  pause: () => void;
  resume: () => void;
  cancel: () => void;
  reset: () => void;
};

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0",
  )}`;
}

export function useFlightTimer(): UseFlightTimerReturn {
  const [status, setStatus] = useState<FlightStatus>("planning");
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);

  useEffect(() => {
    if (status !== "flying") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSecondsRemaining((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(intervalId);
          setStatus("landed");
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [status]);

  const progress = useMemo(() => {
    if (totalSeconds === 0) {
      return 0;
    }

    const completedSeconds = totalSeconds - secondsRemaining;

    return Math.min(Math.max((completedSeconds / totalSeconds) * 100, 0), 100);
  }, [secondsRemaining, totalSeconds]);

  function start(durationMinutes: number) {
    const durationInSeconds = durationMinutes * 60;

    setTotalSeconds(durationInSeconds);
    setSecondsRemaining(durationInSeconds);
    setStatus("flying");
  }

  function pause() {
    if (status === "flying") {
      setStatus("paused");
    }
  }

  function resume() {
    if (status === "paused" && secondsRemaining > 0) {
      setStatus("flying");
    }
  }

  function cancel() {
    setSecondsRemaining(0);
    setTotalSeconds(0);
    setStatus("planning");
  }

  function reset() {
    setSecondsRemaining(0);
    setTotalSeconds(0);
    setStatus("planning");
  }

  return {
    status,
    secondsRemaining,
    progress,
    formattedTime: formatTime(secondsRemaining),
    start,
    pause,
    resume,
    cancel,
    reset,
  };
}
