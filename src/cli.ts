#!/usr/bin/env node
import { parseArgs } from 'node:util';

import { inTimeZone, toICalendar, type EventName } from './index.ts';
import { EVENT_TITLES } from './titles.ts';

const HELP = `Usage: black-friday [year] [options]

Shows the dates of a year, or the next ones.

Options:
  -z, --time-zone <name>  Time zone, such as America/New_York (default: the one of the system)
      --json              Print JSON
      --ics               Print a calendar file: black-friday 2026 --ics > events.ics
  -h, --help              Show this help`;

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function run(): string {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      'time-zone': { type: 'string', short: 'z' },
      json: { type: 'boolean' },
      ics: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) return HELP;

  const [yearText] = positionals;
  if (positionals.length > 1 || (yearText !== undefined && !/^\d{1,4}$/.test(yearText))) {
    throw new Error(`Invalid year: ${positionals.join(' ')}`);
  }

  const timeZone = values['time-zone'] ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const calendar = inTimeZone(timeZone);
  // Without a year, the events stay together until the last one has passed
  const year = yearText === undefined ? undefined : Number(yearText);
  const last = year === undefined ? calendar.nextGivingTuesday() : calendar.givingTuesday(year);
  const eventYear = year ?? Number(last.toLocaleDateString('en-US', { timeZone, year: 'numeric' }));

  // Printing it adds the last "\n" again
  if (values.ics) return toICalendar(eventYear).slice(0, -1);

  const daysUntil: Record<EventName, number> = {
    thanksgiving: calendar.daysUntilThanksgiving(eventYear),
    blackFriday: calendar.daysUntilBlackFriday(eventYear),
    smallBusinessSaturday: calendar.daysUntilSmallBusinessSaturday(eventYear),
    cyberMonday: calendar.daysUntilCyberMonday(eventYear),
    givingTuesday: calendar.daysUntilGivingTuesday(eventYear),
  };
  const format = new Intl.DateTimeFormat('en-US', { timeZone, dateStyle: 'full' });
  const events = Object.entries(calendar.getEvents(eventYear)) as [EventName, Date][];

  if (values.json) {
    const items = events.map(([event, date]) => ({ event, date, daysUntil: daysUntil[event] }));
    return JSON.stringify({ timeZone, events: items }, null, 2);
  }
  return events
    .map(([event, date]) =>
      [
        EVENT_TITLES[event].padEnd(25),
        format.format(date).padEnd(30),
        relativeTime.format(daysUntil[event], 'day'),
      ].join(''),
    )
    .join('\n');
}

try {
  console.log(run());
} catch (error) {
  console.error(`${(error as Error).message}\n\n${HELP}`);
  process.exitCode = 1;
}
