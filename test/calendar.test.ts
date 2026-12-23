import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import * as events from '../src/index.ts';

const { inTimeZone } = events;
const date = (text: string) => new Date(text);
const iso = (timeZone: string) => inTimeZone(timeZone).blackFriday(2026).toISOString();

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe('time zones', () => {
  it('returns the midnight of the time zone', () => {
    expect(iso('America/New_York')).toBe('2026-11-27T05:00:00.000Z');
    expect(iso('America/Los_Angeles')).toBe('2026-11-27T08:00:00.000Z');
    expect(iso('Europe/Rome')).toBe('2026-11-26T23:00:00.000Z');
    expect(iso('Asia/Kolkata')).toBe('2026-11-26T18:30:00.000Z');
    expect(iso('Pacific/Kiritimati')).toBe('2026-11-26T10:00:00.000Z');
    expect(iso('UTC')).toBe('2026-11-27T00:00:00.000Z');
  });

  it('knows which day it is there', () => {
    vi.setSystemTime(date('2026-11-27T04:59:59Z'));
    expect(inTimeZone('America/New_York').isBlackFriday()).toBe(false);
    expect(inTimeZone('America/New_York').daysUntilBlackFriday()).toBe(1);
    expect(inTimeZone('Europe/Rome').isBlackFriday()).toBe(true);

    vi.setSystemTime(date('2026-11-27T05:00:00Z'));
    expect(inTimeZone('America/New_York').isBlackFriday()).toBe(true);
  });

  it('uses the year of the time zone', () => {
    vi.setSystemTime(date('2026-12-31T23:30:00Z'));
    expect(inTimeZone('Asia/Tokyo').blackFriday().toISOString()).toBe('2027-11-25T15:00:00.000Z');
    expect(inTimeZone('UTC').blackFriday().getUTCFullYear()).toBe(2026);
  });

  it('agrees with the functions for the system time zone', () => {
    for (const timeZone of ['America/New_York', 'Europe/Rome', 'Australia/Sydney', 'Asia/Tehran']) {
      vi.stubEnv('TZ', timeZone);
      const calendar = inTimeZone(timeZone);
      for (let year = 1990; year < 2060; year++) {
        expect(calendar.getEvents(year)).toEqual(events.getEvents(year));
      }
    }
  });

  it('rejects unknown time zones', () => {
    expect(() => inTimeZone('Mars/Olympus')).toThrow(RangeError);
  });

  it('offers the same functions as the package', () => {
    const { countdown: _, inTimeZone: __, toICalendar: ___, ...functions } = events;
    expect(Object.keys(inTimeZone('UTC')).toSorted()).toEqual(Object.keys(functions).toSorted());
  });
});

describe('other events', () => {
  it('returns all the events of a year', () => {
    const days = Object.values(events.getEvents(2026)).map((day) => day.toDateString());
    expect(days).toEqual([
      'Thu Nov 26 2026',
      'Fri Nov 27 2026',
      'Sat Nov 28 2026',
      'Mon Nov 30 2026',
      'Tue Dec 01 2026',
    ]);
  });

  it('tells which event is on a day', () => {
    const names = [25, 26, 27, 28, 29, 30, 31].map((day) =>
      events.getEvent(new Date(2026, 10, day, 12)),
    );
    expect(names).toEqual([
      null,
      'thanksgiving',
      'blackFriday',
      'smallBusinessSaturday',
      null,
      'cyberMonday',
      'givingTuesday',
    ]);
  });

  it('knows the long weekend', () => {
    const days = [25, 26, 29, 30, 31].map((day) =>
      events.isCyberWeekend(new Date(2026, 10, day, 23)),
    );
    expect(days).toEqual([false, true, true, true, false]);
  });
});

describe('next event', () => {
  it('returns the first one on or after a day', () => {
    const { getNextEvent } = inTimeZone('America/New_York');
    expect(getNextEvent(date('2026-11-26T04:59:59Z'))).toEqual({
      event: 'thanksgiving',
      date: date('2026-11-26T05:00:00Z'),
      daysUntil: 1,
    });
    const names = [26, 27, 28, 29, 30, 31, 32].map(
      (day) => events.getNextEvent(new Date(2026, 10, day, 12)).event,
    );
    expect(names).toEqual([
      'thanksgiving',
      'blackFriday',
      'smallBusinessSaturday',
      'cyberMonday',
      'cyberMonday',
      'givingTuesday',
      'thanksgiving',
    ]);
    expect(events.getNextEvent(new Date(2026, 11, 2)).date).toEqual(events.thanksgiving(2027));
  });
});

describe('cyber weekend', () => {
  const { cyberWeekend, nextCyberWeekend } = inTimeZone('America/New_York');
  const weekend = { start: date('2026-11-26T05:00:00Z'), end: date('2026-12-01T05:00:00Z') };

  it('ends when Cyber Monday does', () => {
    expect(cyberWeekend(2026)).toEqual(weekend);
    vi.setSystemTime(date('2026-03-01T00:00:00Z'));
    expect(cyberWeekend()).toEqual(weekend);
  });

  it('stays the same until it is over', () => {
    expect(nextCyberWeekend(date('2026-02-01T00:00:00Z'))).toEqual(weekend);
    expect(nextCyberWeekend(date('2026-12-01T04:59:59Z'))).toEqual(weekend);
    expect(nextCyberWeekend(date('2026-12-01T05:00:00Z'))).toEqual(cyberWeekend(2027));
  });
});

describe('iCalendar', () => {
  it('lists the days of the events', () => {
    vi.setSystemTime(date('2026-01-02T03:04:05Z'));
    expect(events.toICalendar(2026, { events: ['blackFriday'] }).split('\r\n')).toEqual([
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//black-friday//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:blackFriday-2026@black-friday',
      'DTSTAMP:20260102T030405Z',
      'DTSTART;VALUE=DATE:20261127',
      'SUMMARY:Black Friday',
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ]);
    expect(events.toICalendar([2026, 2027]).match(/BEGIN:VEVENT/g)).toHaveLength(10);
  });

  it('gives the same days in every time zone', () => {
    const days = ['Pacific/Kiritimati', 'America/Los_Angeles'].map((timeZone) => {
      vi.stubEnv('TZ', timeZone);
      return events.toICalendar(2026).match(/DATE:\d+/g);
    });
    expect(days[0]).toEqual(days[1]);
  });

  it('escapes and folds the titles', () => {
    const title = `Sconti, "caffè"; ${'è'.repeat(60)}\nfine`;
    const file = events.toICalendar(2026, { titles: { blackFriday: title } });
    const lines = file.split('\r\n');
    expect(lines.every((line) => new TextEncoder().encode(line).length <= 75)).toBe(true);
    expect(file.replaceAll('\r\n ', '')).toContain(
      `SUMMARY:Sconti\\, "caffè"\\; ${'è'.repeat(60)}\\nfine\r\n`,
    );
  });
});

describe('countdown', () => {
  it('splits the time left', () => {
    const { countdown } = events;
    const to = date('2026-11-27T05:00:00Z');
    expect(countdown(to, date('2026-11-25T01:58:57.500Z'))).toEqual({
      total: 183_662_500,
      days: 2,
      hours: 3,
      minutes: 1,
      seconds: 2,
    });
    const over = { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    expect(countdown(to, date('2026-11-28T00:00:00Z'))).toEqual(over);
  });
});
