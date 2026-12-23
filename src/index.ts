const NOVEMBER = 10;
const THURSDAY = 4;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const currentYear = (): number => new Date().getFullYear();

/** Creates a date in November at local midnight. Days after the 30th are in December. */
function inNovember(year: number, day: number): Date {
  const date = new Date(year, NOVEMBER, day);
  // The constructor reads the years from 0 to 99 as 1900 to 1999
  date.setFullYear(year, NOVEMBER, day);
  return date;
}

function daysAfterThanksgiving(year: number, days: number): Date {
  const firstWeekday = inNovember(year, 1).getDay();
  const firstThursday = 1 + ((THURSDAY - firstWeekday + 7) % 7);
  return inNovember(year, firstThursday + 21 + days);
}

// Uses UTC because local days last 23 or 25 hours when the clocks change
const toUTCDay = (date: Date): number =>
  Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY;

/** Counts calendar days. */
function daysBetween(from: Date, to: Date): number {
  return toUTCDay(to) - toUTCDay(from);
}

type GetDate = (year?: number) => Date;

function findNext(getDate: GetDate, from: Date): Date {
  const date = getDate(from.getFullYear());
  return daysBetween(from, date) >= 0 ? date : getDate(from.getFullYear() + 1);
}

const isSameDay = (getDate: GetDate, date: Date): boolean =>
  daysBetween(date, getDate(date.getFullYear())) === 0;

/** Thanksgiving in the United States, the fourth Thursday of November, at local midnight. */
export const thanksgiving = (year: number = currentYear()): Date => daysAfterThanksgiving(year, 0);

/** Black Friday, the day after Thanksgiving, at local midnight. */
export const blackFriday = (year: number = currentYear()): Date => daysAfterThanksgiving(year, 1);

/** Cyber Monday, the Monday after Thanksgiving, at local midnight. */
export const cyberMonday = (year: number = currentYear()): Date => daysAfterThanksgiving(year, 4);

/** The first Thanksgiving on or after a date, which is today by default. */
export const nextThanksgiving = (from: Date = new Date()): Date => findNext(thanksgiving, from);

/** The first Black Friday on or after a date, which is today by default. */
export const nextBlackFriday = (from: Date = new Date()): Date => findNext(blackFriday, from);

/** The first Cyber Monday on or after a date, which is today by default. */
export const nextCyberMonday = (from: Date = new Date()): Date => findNext(cyberMonday, from);

/** Whether a date, which is today by default, is Thanksgiving. */
export const isThanksgiving = (date: Date = new Date()): boolean => isSameDay(thanksgiving, date);

/** Whether a date, which is today by default, is Black Friday. */
export const isBlackFriday = (date: Date = new Date()): boolean => isSameDay(blackFriday, date);

/** Whether a date, which is today by default, is Cyber Monday. */
export const isCyberMonday = (date: Date = new Date()): boolean => isSameDay(cyberMonday, date);

/** Calendar days until Thanksgiving of a year: 0 on the day itself, negative once it has passed. */
export const daysUntilThanksgiving = (year: number = currentYear()): number =>
  daysBetween(new Date(), thanksgiving(year));

/** Calendar days until Black Friday of a year: 0 on the day itself, negative once it has passed. */
export const daysUntilBlackFriday = (year: number = currentYear()): number =>
  daysBetween(new Date(), blackFriday(year));

/** Calendar days until Cyber Monday of a year: 0 on the day itself, negative once it has passed. */
export const daysUntilCyberMonday = (year: number = currentYear()): number =>
  daysBetween(new Date(), cyberMonday(year));

/** Calendar days until the next Thanksgiving: 0 on the day itself, never negative. */
export const daysUntilNextThanksgiving = (from: Date = new Date()): number =>
  daysBetween(from, nextThanksgiving(from));

/** Calendar days until the next Black Friday: 0 on the day itself, never negative. */
export const daysUntilNextBlackFriday = (from: Date = new Date()): number =>
  daysBetween(from, nextBlackFriday(from));

/** Calendar days until the next Cyber Monday: 0 on the day itself, never negative. */
export const daysUntilNextCyberMonday = (from: Date = new Date()): number =>
  daysBetween(from, nextCyberMonday(from));
