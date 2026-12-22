const NOVEMBER = 10;
const THURSDAY = 4;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const currentYear = (): number => new Date().getFullYear();

const thanksgivingDay = (year: number): number => {
  const firstWeekday = new Date(year, NOVEMBER, 1).getDay();
  const firstThursday = 1 + ((THURSDAY - firstWeekday + 7) % 7);
  return firstThursday + 21;
};

/** Thanksgiving: the fourth Thursday of November, at local midnight. */
export const thanksgiving = (year: number = currentYear()): Date => new Date(year, NOVEMBER, thanksgivingDay(year));

/** Black Friday: the day after Thanksgiving, at local midnight. */
export const blackFriday = (year: number = currentYear()): Date => new Date(year, NOVEMBER, thanksgivingDay(year) + 1);

/** Cyber Monday: the Monday after Thanksgiving, at local midnight. */
export const cyberMonday = (year: number = currentYear()): Date => new Date(year, NOVEMBER, thanksgivingDay(year) + 4);

// Compares calendar days in UTC: local days last 23 or 25 hours when daylight saving time changes
const toUTCDay = (date: Date): number => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY;

const daysUntil = (date: Date): number => toUTCDay(date) - toUTCDay(new Date());

/** Calendar days until Thanksgiving: 0 on the day itself, negative once it has passed. */
export const daysUntilThanksgiving = (year: number = currentYear()): number => daysUntil(thanksgiving(year));

/** Calendar days until Black Friday: 0 on the day itself, negative once it has passed. */
export const daysUntilBlackFriday = (year: number = currentYear()): number => daysUntil(blackFriday(year));

/** Calendar days until Cyber Monday: 0 on the day itself, negative once it has passed. */
export const daysUntilCyberMonday = (year: number = currentYear()): number => daysUntil(cyberMonday(year));
