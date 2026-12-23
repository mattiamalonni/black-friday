# Changelog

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
