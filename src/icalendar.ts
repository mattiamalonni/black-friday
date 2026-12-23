import type { Calendar, EventName } from './calendar.ts';
import { EVENT_TITLES } from './titles.ts';

export interface ICalendarOptions {
  /** The events to include, all of them by default. */
  events?: readonly EventName[];
  /** Replaces the titles, for example to translate them. */
  titles?: Partial<Record<EventName, string>>;
}

const pad = (value: number, length = 2) => String(value).padStart(length, '0');

const formatDay = (date: Date): string =>
  pad(date.getUTCFullYear(), 4) + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate());

const escape = (text: string): string =>
  text.replace(/[\\;,]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n');

/** Splits a line longer than 75 bytes, as the format requires. */
function fold(line: string): string {
  const encoder = new TextEncoder();
  let output = '';
  let length = 0;
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (length + size > 75) {
      output += '\r\n ';
      length = 1;
    }
    output += character;
    length += size;
  }
  return output;
}

/** Creates the text of an iCalendar file. The calendar must be the one of UTC. */
export function createICalendar(
  calendar: Calendar,
  years: readonly number[],
  { events, titles }: ICalendarOptions,
): string {
  const now = new Date();
  const timestamp = `${formatDay(now)}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const lines = years.flatMap((year) =>
    (Object.entries(calendar.getEvents(year)) as [EventName, Date][])
      .filter(([event]) => !events || events.includes(event))
      .flatMap(([event, date]) => [
        'BEGIN:VEVENT',
        // The same event always has the same identifier, so importing it twice does not repeat it
        `UID:${event}-${year}@black-friday`,
        `DTSTAMP:${timestamp}`,
        // Without an end, it lasts the whole day, in the time zone of whoever sees it
        `DTSTART;VALUE=DATE:${formatDay(date)}`,
        `SUMMARY:${escape(titles?.[event] ?? EVENT_TITLES[event])}`,
        'TRANSP:TRANSPARENT',
        'END:VEVENT',
      ]),
  );

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//black-friday//EN',
    'CALSCALE:GREGORIAN',
    ...lines,
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n');
}
