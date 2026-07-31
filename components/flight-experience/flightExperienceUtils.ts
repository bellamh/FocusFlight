export type PlanningScreen =
  | "departure"
  | "check-in"
  | "takeoff"
  | "landing"
  | "passport"
  | "stats"
  | "achievements";

export type BoardingPassInfo = {
  seat: string;
  gate: string;
  boardingGroup: string;
  terminal: string;
  boardingTime: string;
};

export type JourneyLogEntry = {
  airlineName: string;
  flightNumber: string;
  originCode: string;
  destinationCode: string;
  destinationName: string;
  completedAt: string;
  durationMinutes: number;
  distanceKm: number;
  mission: string;
  success: boolean;
};

export type JourneyStats = {
  totalFlights: number;
  countriesVisited: number;
  citiesUnlocked: number;
  hoursFocused: number;
  totalVirtualMiles: number;
  longestFocusStreak: number;
  currentStreak: number;
  averageSessionDuration: number;
  earlyBirdSessions: number;
};

export type AchievementItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
};

const seatLetters = ["A", "B", "C", "D", "E", "F"];
const boardingGroups = ["A", "B", "C", "D"];
const terminals = ["1", "2", "3", "4", "S"];

export function randomItem<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateBoardingPassInfo(
  scheduledDeparture: string | null,
): BoardingPassInfo {
  const seatNumber = `${Math.ceil(Math.random() * 30)}${randomItem(
    seatLetters,
  )}`;
  const gateNumber = `${randomItem(["A", "B", "C", "D", "E", "F"])}${Math.ceil(
    Math.random() * 15,
  )}`;
  const boardingGroup = randomItem(boardingGroups);
  const terminal = randomItem(terminals);

  const departureDate = scheduledDeparture
    ? new Date(scheduledDeparture)
    : new Date();
  const boardingDate = new Date(departureDate.getTime() - 30 * 60 * 1000);

  return {
    seat: seatNumber,
    gate: gateNumber,
    boardingGroup,
    terminal,
    boardingTime: new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(boardingDate),
  };
}

export function formatScheduledTime(date: string | null) {
  if (!date) {
    return "On time";
  }

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export function getFlightStatus(date: string | null) {
  if (!date) {
    return "On Time";
  }

  const departure = new Date(date).getTime();
  const now = Date.now();
  const deltaMinutes = (departure - now) / 1000 / 60;

  if (deltaMinutes <= 5) {
    return "Final Call";
  }

  if (deltaMinutes <= 25) {
    return "Boarding";
  }

  return "On Time";
}

export function getStatusStyles(status: string) {
  switch (status) {
    case "Final Call":
      return {
        text: "text-[var(--ff-icy)]",
        bg: "bg-[var(--ff-persian)]/10",
        ring: "ring-[var(--ff-persian)]/30",
      };
    case "Boarding":
      return {
        text: "text-[var(--ff-icy)]",
        bg: "bg-[var(--ff-cornflower)]/10",
        ring: "ring-[var(--ff-cornflower)]/30",
      };
    default:
      return {
        text: "text-[var(--ff-icy)]",
        bg: "bg-[var(--ff-dusk)]/10",
        ring: "ring-[var(--ff-dusk)]/30",
      };
  }
}

export function getAirlineInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function getCountryFlag(destination: string) {
  const flags: Record<string, string> = {
    Tokyo: "🇯🇵",
    Paris: "🇫🇷",
    London: "🇬🇧",
    Rome: "🇮🇹",
    Barcelona: "🇪🇸",
    Sydney: "🇦🇺",
    Berlin: "🇩🇪",
    Amsterdam: "🇳🇱",
    Dubai: "🇦🇪",
    Toronto: "🇨🇦",
    Singapore: "🇸🇬",
    "New York": "🇺🇸",
  };

  return flags[destination] ?? "🏁";
}

export function getFlightPhase(progress: number) {
  const percentage = Math.min(Math.max(progress, 0), 100);

  if (percentage < 12) {
    return "Taxiing";
  }

  if (percentage < 35) {
    return "Climbing";
  }

  if (percentage < 70) {
    return "Cruising";
  }

  if (percentage < 92) {
    return "Descending";
  }

  return "Final Approach";
}

export function getCurrentLocation(progress: number) {
  const percentage = Math.min(Math.max(progress, 0), 100);

  if (percentage < 18) {
    return "Leaving the gate";
  }

  if (percentage < 40) {
    return "Crossing the Atlantic";
  }

  if (percentage < 74) {
    return "Above continental airspace";
  }

  if (percentage < 92) {
    return "Approaching the destination";
  }

  return "Preparing for landing";
}

export function formatLogDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function computeStats(
  journeyLog: JourneyLogEntry[],
  defaultDurationMinutes: number,
): JourneyStats {
  const totalFlights = journeyLog.length;
  const uniqueDestinations = Array.from(
    new Set(journeyLog.map((entry) => entry.destinationName)),
  );
  const totalFocusMinutes = journeyLog.reduce(
    (sum, entry) => sum + entry.durationMinutes,
    0,
  );
  const totalVirtualMiles = journeyLog.reduce(
    (sum, entry) => sum + entry.distanceKm,
    0,
  );
  const averageSessionDuration =
    totalFlights > 0
      ? Math.round(totalFocusMinutes / totalFlights)
      : defaultDurationMinutes;
  const hoursFocused = Number((totalFocusMinutes / 60).toFixed(1));

  const uniqueDates = Array.from(
    new Set(
      journeyLog
        .map((entry) => new Date(entry.completedAt).toISOString().slice(0, 10))
        .sort(),
    ),
  );

  let longestStreak = 0;
  let currentStreak = 0;

  if (uniqueDates.length > 0) {
    const dayMs = 24 * 60 * 60 * 1000;
    const sortedDates = uniqueDates.map(
      (date) => new Date(`${date}T00:00:00Z`),
    );

    let streak = 1;
    longestStreak = 1;

    for (let index = 1; index < sortedDates.length; index += 1) {
      const previous = sortedDates[index - 1].getTime();
      const current = sortedDates[index].getTime();
      const diff = (current - previous) / dayMs;

      if (diff === 1) {
        streak += 1;
        longestStreak = Math.max(longestStreak, streak);
      } else {
        streak = 1;
      }
    }

    const today = new Date();
    let cursor = new Date(today);
    cursor.setHours(0, 0, 0, 0);

    while (uniqueDates.includes(cursor.toISOString().slice(0, 10))) {
      currentStreak += 1;
      cursor = new Date(cursor.getTime() - dayMs);
    }
  }

  const earlyBirdSessions = journeyLog.filter(
    (entry) => new Date(entry.completedAt).getHours() < 9,
  ).length;

  return {
    totalFlights,
    countriesVisited: uniqueDestinations.length,
    citiesUnlocked: uniqueDestinations.length,
    hoursFocused,
    totalVirtualMiles,
    longestFocusStreak: longestStreak,
    currentStreak,
    averageSessionDuration,
    earlyBirdSessions,
  };
}

export function getAchievements(stats: JourneyStats): AchievementItem[] {
  return [
    {
      id: "first-flight",
      title: "First Takeoff",
      description: "Complete your first focus flight",
      icon: "✈️",
      unlocked: stats.totalFlights >= 1,
    },
    {
      id: "continental-explorer",
      title: "Continental Explorer",
      description: "Visit three new destinations",
      icon: "🧭",
      unlocked: stats.countriesVisited >= 3,
    },
    {
      id: "momentum-builder",
      title: "Momentum Builder",
      description: "Hold a three-day streak",
      icon: "🔥",
      unlocked: stats.longestFocusStreak >= 3,
    },
    {
      id: "sky-miles",
      title: "Sky Miles",
      description: "Travel over 2,000 km virtually",
      icon: "🌍",
      unlocked: stats.totalVirtualMiles >= 2000,
    },
    {
      id: "sunrise-crew",
      title: "Sunrise Crew",
      description: "Complete an early bird session",
      icon: "☀️",
      unlocked: stats.earlyBirdSessions >= 1,
    },
  ];
}
