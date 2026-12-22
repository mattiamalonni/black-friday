import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { blackFriday, cyberMonday, daysUntilBlackFriday, daysUntilCyberMonday, daysUntilThanksgiving, thanksgiving } from '../src';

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
  ])('finds the dates of %i', (year, expectedThanksgiving, expectedBlackFriday, expectedCyberMonday) => {
    expect(format(thanksgiving(year))).toBe(expectedThanksgiving);
    expect(format(blackFriday(year))).toBe(expectedBlackFriday);
    expect(format(cyberMonday(year))).toBe(expectedCyberMonday);
  });
});

// Daylight saving time ends between October and Thanksgiving in New York and Rome, and starts in Sydney
describe.each(['America/New_York', 'Europe/Rome', 'Australia/Sydney', 'UTC'])('days until in %s', timeZone => {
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

  it.each([0, 10, 23])('counts calendar days across daylight saving time at %i:59', hour => {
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
});
