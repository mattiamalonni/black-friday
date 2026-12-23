# Changelog

## 0.4.0

### Added

- `inTimeZone`, which returns every function for a given time zone.
- Small Business Saturday and Giving Tuesday, with the same functions as the other events.
- `countdown`, which splits the time left into days, hours, minutes and seconds.
- `isCyberWeekend`, `getEvent` and `getEvents`.
- `npx black-friday`, which shows the dates in the terminal.

## 0.3.0

### Added

- `nextThanksgiving`, `nextBlackFriday` and `nextCyberMonday`, which move to the next year once the event has passed.
- `daysUntilNextThanksgiving`, `daysUntilNextBlackFriday` and `daysUntilNextCyberMonday`.
- `isThanksgiving`, `isBlackFriday` and `isCyberMonday`.

### Fixed

- Years before 100 were read as years of the 20th century.

## 0.2.1

### Fixed

- `daysUntilThanksgiving`, `daysUntilBlackFriday` and `daysUntilCyberMonday` returned one day too many when daylight saving time ended before the event.
- `import` in Node.js loads the ES module instead of the CommonJS one.
