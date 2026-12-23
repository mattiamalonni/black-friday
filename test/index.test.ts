import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import * as events from '../src/index.ts';

const {
  blackFriday,
  cyberMonday,
  daysUntilBlackFriday,
  daysUntilCyberMonday,
  daysUntilThanksgiving,
  thanksgiving,
} = events;

const format = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');

describe('dates', () => {
  // One year for each weekday on which November can start
  it.each([
    [2020, '2020-11-26', '2020-11-27', '2020-11-30'], // Sunday
    [2021, '2021-11-25', '2021-11-26', '2021-11-29'], // Monday
    [2022, '2022-11-24', '2022-11-25', '2022-11-28'], // Tuesday
    [2023, '2023-11-23', '2023-11-24', '2023-11-27'], // Wednesday
    [2018, '2018-11-22', '2018-11-23', '2018-11-26'], // Thursday
    [2024, '2024-11-28', '2024-11-29', '2024-12-2'], // Friday
    [2025, '2025-11-27', '2025-11-28', '2025-12-1'], // Saturday
  ])(
    'finds the dates of %i',
    (year, expectedThanksgiving, expectedBlackFriday, expectedCyberMonday) => {
      expect(format(thanksgiving(year))).toBe(expectedThanksgiving);
      expect(format(blackFriday(year))).toBe(expectedBlackFriday);
      expect(format(cyberMonday(year))).toBe(expectedCyberMonday);
    },
  );
});

// Daylight saving time ends between October and Thanksgiving in New York and Rome, and starts in Sydney
describe.each(['America/New_York', 'Europe/Rome', 'Australia/Sydney', 'UTC'])(
  'days until in %s',
  (timeZone) => {
    beforeEach(() => {
      vi.stubEnv('TZ', timeZone);
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllEnvs();
    });

    it('runs in the expected time zone', () => {
      expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(timeZone);
    });

    it.each([0, 10, 23])('counts calendar days across daylight saving time at %i:59', (hour) => {
      vi.setSystemTime(new Date(2026, 8, 15, hour, 59));
      expect(daysUntilThanksgiving()).toBe(72);
      expect(daysUntilBlackFriday()).toBe(73);
      expect(daysUntilCyberMonday()).toBe(76);
    });

    it('returns 0 on the day and a negative number afterwards', () => {
      vi.setSystemTime(new Date(2026, 10, 27, 18));
      expect(daysUntilBlackFriday()).toBe(0);
      expect(daysUntilThanksgiving()).toBe(-1);
      expect(daysUntilBlackFriday(2027)).toBe(364);
    });
  },
);

describe('next events', () => {
  it('returns the event of this year until the end of the day', () => {
    expect(format(events.nextBlackFriday(new Date(2026, 0, 1)))).toBe('2026-11-27');
    expect(format(events.nextBlackFriday(new Date(2026, 10, 27, 23, 59)))).toBe('2026-11-27');
    expect(format(events.nextThanksgiving(new Date(2026, 10, 26)))).toBe('2026-11-26');
  });

  it('moves to the next year afterwards', () => {
    expect(format(events.nextBlackFriday(new Date(2026, 10, 28)))).toBe('2027-11-26');
    expect(format(events.nextThanksgiving(new Date(2026, 11, 31)))).toBe('2027-11-25');
    expect(format(events.nextCyberMonday(new Date(2024, 11, 2)))).toBe('2024-12-2');
    expect(format(events.nextCyberMonday(new Date(2024, 11, 3)))).toBe('2025-12-1');
  });

  it('counts the days until them', () => {
    expect(events.daysUntilNextBlackFriday(new Date(2026, 10, 27, 12))).toBe(0);
    expect(events.daysUntilNextBlackFriday(new Date(2026, 10, 28))).toBe(363);
    expect(events.daysUntilNextThanksgiving(new Date(2026, 10, 25, 23))).toBe(1);
    expect(events.daysUntilNextCyberMonday(new Date(2026, 10, 27))).toBe(3);
  });

  it('recognizes the day', () => {
    expect(events.isBlackFriday(new Date(2026, 10, 27, 23, 59))).toBe(true);
    expect(events.isBlackFriday(new Date(2026, 10, 28))).toBe(false);
    expect(events.isThanksgiving(new Date(2026, 10, 26))).toBe(true);
    expect(events.isCyberMonday(new Date(2024, 11, 2))).toBe(true);
  });
});

it('supports the years before 100', () => {
  expect(blackFriday(50).getFullYear()).toBe(50);
  expect(blackFriday(50).getDay()).toBe(5);
});
