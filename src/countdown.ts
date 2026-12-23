export interface Countdown {
  /** Milliseconds left, 0 once the moment has come. */
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Splits the time left until a moment, to show it as a countdown.
 *
 * @param to The moment to reach, such as `nextBlackFriday()`.
 * @param from The moment to start from, which is now by default.
 */
export function countdown(to: Date, from: Date = new Date()): Countdown {
  const total = Math.max(to.getTime() - from.getTime(), 0);
  const seconds = Math.floor(total / 1000);

  return {
    total,
    days: Math.floor(seconds / 86_400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}
