const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** A day of the calendar, as the number of days since January 1, 1970. */
export type Day = number;

/** Converts between moments and calendar days. */
export interface Clock {
  toDay: (date: Date) => Day;
  /** Returns the midnight at which a day starts. */
  toDate: (day: Day) => Date;
}

/** Creates the number of a day. Months start from 0, and days can be out of the month. */
export function createDay(year: number, month: number, dayOfMonth: number): Day {
  const date = new Date(0);
  // Date.UTC reads the years from 0 to 99 as 1900 to 1999
  date.setUTCFullYear(year, month, dayOfMonth);
  return date.getTime() / MS_PER_DAY;
}

export const getYear = (day: Day): number => new Date(day * MS_PER_DAY).getUTCFullYear();

/** From 0 for Sunday to 6 for Saturday. */
export const getWeekday = (day: Day): number => new Date(day * MS_PER_DAY).getUTCDay();

/** Uses the time zone of the system, even if it changes later. */
export const localClock: Clock = {
  toDay: (date) => createDay(date.getFullYear(), date.getMonth(), date.getDate()),
  toDate: (day) => {
    const utc = new Date(day * MS_PER_DAY);
    const date = new Date(2000, 0, 1);
    date.setFullYear(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
    return date;
  },
};

/** Uses an IANA time zone such as "America/New_York". Throws a RangeError if it does not exist. */
export function createClock(timeZone: string): Clock {
  const format = new Intl.DateTimeFormat('en-US-u-ca-iso8601-nu-latn', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  });

  /** Returns the time that clocks show in the time zone, as if it were UTC. */
  const toWallTime = (time: number): number => {
    const parts = Object.fromEntries(
      format.formatToParts(time).map(({ type, value }) => [type, Number(value)]),
    );
    const { year, month, day, hour, minute, second } = parts as Record<string, number>;
    return (
      createDay(year!, month! - 1, day!) * MS_PER_DAY +
      ((hour! * 60 + minute!) * 60 + second!) * 1000
    );
  };

  return {
    toDay: (date) => Math.floor(toWallTime(date.getTime()) / MS_PER_DAY),
    toDate: (day) => {
      const midnight = day * MS_PER_DAY;
      const guess = midnight - (toWallTime(midnight) - midnight);
      // The offset can be another one at the guessed time, if the clocks change in between
      return new Date(guess - (toWallTime(guess) - midnight));
    },
  };
}
