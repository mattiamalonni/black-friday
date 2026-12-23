import { createDay, getWeekday, getYear, localClock, type Clock, type Day } from './time-zone.ts';

const NOVEMBER = 10;
const THURSDAY = 4;

/** The days between Thanksgiving and each event, in order. */
const EVENTS = {
  thanksgiving: 0,
  blackFriday: 1,
  smallBusinessSaturday: 2,
  cyberMonday: 4,
  givingTuesday: 5,
} as const;

export type EventName = keyof typeof EVENTS;

/** Returns the midnight at which the event of a year starts. The default is the current year. */
export type GetDate = (year?: number) => Date;
/** Returns the first event on or after a date. The default is today. */
export type GetNextDate = (from?: Date) => Date;
/** Tells whether the event is on a date. The default is today. */
export type IsDate = (date?: Date) => boolean;
/** Returns the calendar days until the event of a year: 0 on the day itself, negative after it. */
export type GetDaysUntil = (year?: number) => number;
/** Returns the calendar days from a date until the next event: 0 on the day itself. */
export type GetDaysUntilNext = (from?: Date) => number;

/** A span of time. The end is the first moment after it. */
export interface Period {
  start: Date;
  end: Date;
}

export interface NextEvent {
  event: EventName;
  /** The midnight at which it starts. */
  date: Date;
  /** Calendar days left: 0 on the day itself. */
  daysUntil: number;
}

export interface Calendar {
  thanksgiving: GetDate;
  blackFriday: GetDate;
  smallBusinessSaturday: GetDate;
  cyberMonday: GetDate;
  givingTuesday: GetDate;

  nextThanksgiving: GetNextDate;
  nextBlackFriday: GetNextDate;
  nextSmallBusinessSaturday: GetNextDate;
  nextCyberMonday: GetNextDate;
  nextGivingTuesday: GetNextDate;

  isThanksgiving: IsDate;
  isBlackFriday: IsDate;
  isSmallBusinessSaturday: IsDate;
  isCyberMonday: IsDate;
  isGivingTuesday: IsDate;

  daysUntilThanksgiving: GetDaysUntil;
  daysUntilBlackFriday: GetDaysUntil;
  daysUntilSmallBusinessSaturday: GetDaysUntil;
  daysUntilCyberMonday: GetDaysUntil;
  daysUntilGivingTuesday: GetDaysUntil;

  daysUntilNextThanksgiving: GetDaysUntilNext;
  daysUntilNextBlackFriday: GetDaysUntilNext;
  daysUntilNextSmallBusinessSaturday: GetDaysUntilNext;
  daysUntilNextCyberMonday: GetDaysUntilNext;
  daysUntilNextGivingTuesday: GetDaysUntilNext;

  /** Tells whether a date is from Thanksgiving to Cyber Monday. The default is today. */
  isCyberWeekend: IsDate;
  /** Returns when the long weekend of a year starts and ends. The default is the current year. */
  cyberWeekend: (year?: number) => Period;
  /** Returns the first long weekend that is not over at a date. The default is now. */
  nextCyberWeekend: (from?: Date) => Period;
  /** Returns the first event on or after a date. The default is today. */
  getNextEvent: (from?: Date) => NextEvent;
  /** Returns the event on a date, or null. The default is today. */
  getEvent: (date?: Date) => EventName | null;
  /** Returns the dates of all the events of a year, in order. The default is the current year. */
  getEvents: (year?: number) => Record<EventName, Date>;
}

function getThanksgiving(year: number): Day {
  const firstOfNovember = createDay(year, NOVEMBER, 1);
  return firstOfNovember + ((THURSDAY - getWeekday(firstOfNovember) + 7) % 7) + 21;
}

const daysAfterThanksgiving = (day: Day): number => day - getThanksgiving(getYear(day));

export function createCalendar({ toDate, toDay }: Clock = localClock): Calendar {
  const today = (): Day => toDay(new Date());

  const createEvent = (offset: number) => {
    const getDay = (year: number = getYear(today())): Day => getThanksgiving(year) + offset;
    const getNextDay = (from: Day): Day => {
      const day = getDay(getYear(from));
      return day >= from ? day : getDay(getYear(from) + 1);
    };

    return {
      on: (year?: number) => toDate(getDay(year)),
      next: (from: Date = new Date()) => toDate(getNextDay(toDay(from))),
      is: (date: Date = new Date()) => daysAfterThanksgiving(toDay(date)) === offset,
      daysUntil: (year?: number) => getDay(year) - today(),
      daysUntilNext: (from: Date = new Date()) => getNextDay(toDay(from)) - toDay(from),
    };
  };

  const thanksgiving = createEvent(EVENTS.thanksgiving);
  const blackFriday = createEvent(EVENTS.blackFriday);
  const smallBusinessSaturday = createEvent(EVENTS.smallBusinessSaturday);
  const cyberMonday = createEvent(EVENTS.cyberMonday);
  const givingTuesday = createEvent(EVENTS.givingTuesday);

  const getCyberWeekend = (year: number): Period => ({
    start: toDate(getThanksgiving(year) + EVENTS.thanksgiving),
    end: toDate(getThanksgiving(year) + EVENTS.cyberMonday + 1),
  });

  return {
    thanksgiving: thanksgiving.on,
    blackFriday: blackFriday.on,
    smallBusinessSaturday: smallBusinessSaturday.on,
    cyberMonday: cyberMonday.on,
    givingTuesday: givingTuesday.on,

    nextThanksgiving: thanksgiving.next,
    nextBlackFriday: blackFriday.next,
    nextSmallBusinessSaturday: smallBusinessSaturday.next,
    nextCyberMonday: cyberMonday.next,
    nextGivingTuesday: givingTuesday.next,

    isThanksgiving: thanksgiving.is,
    isBlackFriday: blackFriday.is,
    isSmallBusinessSaturday: smallBusinessSaturday.is,
    isCyberMonday: cyberMonday.is,
    isGivingTuesday: givingTuesday.is,

    daysUntilThanksgiving: thanksgiving.daysUntil,
    daysUntilBlackFriday: blackFriday.daysUntil,
    daysUntilSmallBusinessSaturday: smallBusinessSaturday.daysUntil,
    daysUntilCyberMonday: cyberMonday.daysUntil,
    daysUntilGivingTuesday: givingTuesday.daysUntil,

    daysUntilNextThanksgiving: thanksgiving.daysUntilNext,
    daysUntilNextBlackFriday: blackFriday.daysUntilNext,
    daysUntilNextSmallBusinessSaturday: smallBusinessSaturday.daysUntilNext,
    daysUntilNextCyberMonday: cyberMonday.daysUntilNext,
    daysUntilNextGivingTuesday: givingTuesday.daysUntilNext,

    isCyberWeekend: (date = new Date()) => {
      const days = daysAfterThanksgiving(toDay(date));
      return days >= EVENTS.thanksgiving && days <= EVENTS.cyberMonday;
    },
    cyberWeekend: (year = getYear(today())) => getCyberWeekend(year),
    nextCyberWeekend: (from = new Date()) => {
      const day = toDay(from);
      const year = getYear(day);
      return getCyberWeekend(daysAfterThanksgiving(day) > EVENTS.cyberMonday ? year + 1 : year);
    },
    getNextEvent: (from = new Date()) => {
      const day = toDay(from);
      const year = getYear(day);
      const next = [year, year + 1]
        .flatMap((eventYear) =>
          Object.entries(EVENTS).map(([event, offset]) => ({
            event: event as EventName,
            day: getThanksgiving(eventYear) + offset,
          })),
        )
        .find((item) => item.day >= day)!;
      return { event: next.event, date: toDate(next.day), daysUntil: next.day - day };
    },
    getEvent: (date = new Date()) => {
      const days = daysAfterThanksgiving(toDay(date));
      const event = Object.entries(EVENTS).find(([, offset]) => offset === days);
      return event ? (event[0] as EventName) : null;
    },
    getEvents: (year) => ({
      thanksgiving: thanksgiving.on(year),
      blackFriday: blackFriday.on(year),
      smallBusinessSaturday: smallBusinessSaturday.on(year),
      cyberMonday: cyberMonday.on(year),
      givingTuesday: givingTuesday.on(year),
    }),
  };
}
