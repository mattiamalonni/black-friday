# Changelog

## 0.2.1

### Fixed

- `daysUntilThanksgiving`, `daysUntilBlackFriday` and `daysUntilCyberMonday` returned one day too many when daylight saving time ended before the event.
- `import` in Node.js loads the ES module instead of the CommonJS one.
