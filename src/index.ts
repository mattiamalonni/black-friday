import {
  createCalendar,
  type Calendar,
  type GetDate,
  type GetDaysUntil,
  type GetDaysUntilNext,
  type GetNextDate,
  type IsDate,
} from './calendar.ts';
import { createICalendar, type ICalendarOptions } from './icalendar.ts';
import { createClock } from './time-zone.ts';

export type { Calendar, EventName, NextEvent, Period } from './calendar.ts';
export { countdown, type Countdown } from './countdown.ts';
export type { ICalendarOptions } from './icalendar.ts';

const local: Calendar = createCalendar();

/**
 * Returns all the functions of this package for a time zone, instead of the one of the system.
 *
 * @param timeZone A name such as "America/New_York". It throws a `RangeError` if it does not exist.
 */
export const inTimeZone = (timeZone: string): Calendar => createCalendar(createClock(timeZone));

/** Thanksgiving in the United States, the fourth Thursday of November, at local midnight. */
export const thanksgiving: GetDate = local.thanksgiving;
/** Black Friday, the day after Thanksgiving, at local midnight. */
export const blackFriday: GetDate = local.blackFriday;
/** Small Business Saturday, two days after Thanksgiving, at local midnight. */
export const smallBusinessSaturday: GetDate = local.smallBusinessSaturday;
/** Cyber Monday, the Monday after Thanksgiving, at local midnight. */
export const cyberMonday: GetDate = local.cyberMonday;
/** Giving Tuesday, the Tuesday after Thanksgiving, at local midnight. */
export const givingTuesday: GetDate = local.givingTuesday;

/** The first Thanksgiving on or after a date, which is today by default. */
export const nextThanksgiving: GetNextDate = local.nextThanksgiving;
/** The first Black Friday on or after a date, which is today by default. */
export const nextBlackFriday: GetNextDate = local.nextBlackFriday;
/** The first Small Business Saturday on or after a date, which is today by default. */
export const nextSmallBusinessSaturday: GetNextDate = local.nextSmallBusinessSaturday;
/** The first Cyber Monday on or after a date, which is today by default. */
export const nextCyberMonday: GetNextDate = local.nextCyberMonday;
/** The first Giving Tuesday on or after a date, which is today by default. */
export const nextGivingTuesday: GetNextDate = local.nextGivingTuesday;

/** Whether a date, which is today by default, is Thanksgiving. */
export const isThanksgiving: IsDate = local.isThanksgiving;
/** Whether a date, which is today by default, is Black Friday. */
export const isBlackFriday: IsDate = local.isBlackFriday;
/** Whether a date, which is today by default, is Small Business Saturday. */
export const isSmallBusinessSaturday: IsDate = local.isSmallBusinessSaturday;
/** Whether a date, which is today by default, is Cyber Monday. */
export const isCyberMonday: IsDate = local.isCyberMonday;
/** Whether a date, which is today by default, is Giving Tuesday. */
export const isGivingTuesday: IsDate = local.isGivingTuesday;

/** Calendar days until Thanksgiving of a year: 0 on the day itself, negative after it. */
export const daysUntilThanksgiving: GetDaysUntil = local.daysUntilThanksgiving;
/** Calendar days until Black Friday of a year: 0 on the day itself, negative after it. */
export const daysUntilBlackFriday: GetDaysUntil = local.daysUntilBlackFriday;
/** Calendar days until Small Business Saturday of a year: 0 on the day itself, negative after it. */
export const daysUntilSmallBusinessSaturday: GetDaysUntil = local.daysUntilSmallBusinessSaturday;
/** Calendar days until Cyber Monday of a year: 0 on the day itself, negative after it. */
export const daysUntilCyberMonday: GetDaysUntil = local.daysUntilCyberMonday;
/** Calendar days until Giving Tuesday of a year: 0 on the day itself, negative after it. */
export const daysUntilGivingTuesday: GetDaysUntil = local.daysUntilGivingTuesday;

/** Calendar days until the next Thanksgiving: 0 on the day itself, never negative. */
export const daysUntilNextThanksgiving: GetDaysUntilNext = local.daysUntilNextThanksgiving;
/** Calendar days until the next Black Friday: 0 on the day itself, never negative. */
export const daysUntilNextBlackFriday: GetDaysUntilNext = local.daysUntilNextBlackFriday;
/** Calendar days until the next Small Business Saturday: 0 on the day itself, never negative. */
export const daysUntilNextSmallBusinessSaturday: GetDaysUntilNext =
  local.daysUntilNextSmallBusinessSaturday;
/** Calendar days until the next Cyber Monday: 0 on the day itself, never negative. */
export const daysUntilNextCyberMonday: GetDaysUntilNext = local.daysUntilNextCyberMonday;
/** Calendar days until the next Giving Tuesday: 0 on the day itself, never negative. */
export const daysUntilNextGivingTuesday: GetDaysUntilNext = local.daysUntilNextGivingTuesday;

/** Whether a date, which is today by default, is from Thanksgiving to Cyber Monday. */
export const isCyberWeekend: Calendar['isCyberWeekend'] = local.isCyberWeekend;
/** When the long weekend of a year starts, on Thanksgiving, and ends, after Cyber Monday. */
export const cyberWeekend: Calendar['cyberWeekend'] = local.cyberWeekend;
/** The first long weekend that is not over yet: the current one, or the next. */
export const nextCyberWeekend: Calendar['nextCyberWeekend'] = local.nextCyberWeekend;
/** The first event on or after a date, which is today by default. */
export const getNextEvent: Calendar['getNextEvent'] = local.getNextEvent;
/** The event on a date, which is today by default, or null. */
export const getEvent: Calendar['getEvent'] = local.getEvent;
/** The dates of all the events of a year, in order. */
export const getEvents: Calendar['getEvents'] = local.getEvents;

/**
 * Creates an iCalendar file (.ics) with the events of some years, to import them in Google Calendar,
 * Outlook, Apple Calendar and others. The events last the whole day.
 *
 * @param years One or more years, such as `[2026, 2027]`.
 */
export const toICalendar = (
  years: number | readonly number[],
  options: ICalendarOptions = {},
): string => createICalendar(inTimeZone('UTC'), [years].flat() as number[], options);
