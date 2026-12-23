# Black Friday 📅

[![npm](https://img.shields.io/npm/v/black-friday)](https://www.npmjs.com/package/black-friday)
[![CI](https://github.com/mattiamalonni/black-friday/actions/workflows/ci.yml/badge.svg)](https://github.com/mattiamalonni/black-friday/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/npm/l/black-friday)](LICENSE)

A lightweight, dependency-free JavaScript utility to calculate the dates of Thanksgiving, Black Friday, Small Business Saturday, Cyber Monday and Giving Tuesday, in any time zone.

## Installation

You can install this package via npm:

```sh
npm install black-friday
```

or using yarn:

```sh
yarn add black-friday
```

## Usage

Import the functions and use them to get the respective holiday dates:

```javascript
import { thanksgiving, blackFriday, cyberMonday } from 'black-friday';

console.log(thanksgiving()); // Returns the date of Thanksgiving for the current year
console.log(blackFriday()); // Returns the date of Black Friday for the current year
console.log(cyberMonday()); // Returns the date of Cyber Monday for the current year

console.log(thanksgiving(2026)); // Returns Thanksgiving date for 2026
console.log(blackFriday(2026)); // Returns Black Friday date for 2026
console.log(cyberMonday(2026)); // Returns Cyber Monday date for 2026
```

How many days are left until the next one?

```javascript
import { daysUntilNextBlackFriday, isBlackFriday, nextBlackFriday } from 'black-friday';

if (isBlackFriday()) {
  console.log('Today is Black Friday!');
} else {
  console.log(`${daysUntilNextBlackFriday()} days left, on ${nextBlackFriday().toDateString()}`);
}
```

### Time Zones

By default, a day starts and ends in the time zone of the system. A server is often in UTC, where Black Friday starts hours before it does in the United States. Use `inTimeZone` to choose the time zone of your customers:

```javascript
import { inTimeZone } from 'black-friday';

const { isBlackFriday, nextBlackFriday } = inTimeZone('America/New_York');

isBlackFriday(); // Whether it is Black Friday in New York
nextBlackFriday(); // The moment it starts there
```

It returns every function of the [API](#api), except `countdown`, which does not need it.

### Countdown

```javascript
import { countdown, nextBlackFriday } from 'black-friday';

const { days, hours, minutes, seconds } = countdown(nextBlackFriday());
```

Everything is `0` once the day has come.

### Command Line

```console
$ npx black-friday 2026 --time-zone America/New_York
Thanksgiving             Thursday, November 26, 2026   27 days ago
Black Friday             Friday, November 27, 2026     26 days ago
...
```

Without a year it shows the next ones. Add `--json` to use them in a script.

## API

Each of these functions exists for the five events: replace `BlackFriday` with `Thanksgiving`, `SmallBusinessSaturday`, `CyberMonday` or `GivingTuesday`.

| Function                          | Returns                                                                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `blackFriday(year?)`              | The date in a year, the current one by default                                            |
| `nextBlackFriday(from?)`          | The first date on or after a day, today by default                                        |
| `isBlackFriday(date?)`            | Whether a day, today by default, is Black Friday                                          |
| `daysUntilNextBlackFriday(from?)` | Calendar days until the next one: `0` on the day itself, never negative                   |
| `daysUntilBlackFriday(year?)`     | Calendar days until the one of a year: `0` on the day itself, negative once it has passed |

The others are about all of them:

| Function                | Returns                                                                         |
| ----------------------- | ------------------------------------------------------------------------------- |
| `getEvents(year?)`      | The dates of the five events of a year                                          |
| `getEvent(date?)`       | The event on a day, such as `"blackFriday"`, or `null`                          |
| `isCyberWeekend(date?)` | Whether a day is from Thanksgiving to Cyber Monday                              |
| `inTimeZone(timeZone)`  | All these functions for a time zone                                             |
| `countdown(to, from?)`  | The time left as `days`, `hours`, `minutes`, `seconds` and `total` milliseconds |

Dates are at midnight, in the time zone of the system or in the one you choose.

## Features

- No dependencies
- Simple and efficient
- Works in both Node.js and browser environments

## License

[MIT](LICENSE)
