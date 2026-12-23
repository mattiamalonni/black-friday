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
    const { countdown: _, inTimeZone: __, ...functions } = events;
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
