# Black Friday 📅

[![npm](https://img.shields.io/npm/v/black-friday)](https://www.npmjs.com/package/black-friday)
[![CI](https://github.com/mattiamalonni/black-friday/actions/workflows/ci.yml/badge.svg)](https://github.com/mattiamalonni/black-friday/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/npm/l/black-friday)](LICENSE)

A lightweight, dependency-free JavaScript utility to calculate Thanksgiving, Black Friday, and Cyber Monday dates for a given year.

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

## API

Each function exists for the three events: replace `BlackFriday` with `Thanksgiving` or `CyberMonday`.

| Function                          | Returns                                                                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `blackFriday(year?)`              | The date in a year, the current one by default                                            |
| `nextBlackFriday(from?)`          | The first date on or after a day, today by default                                        |
| `isBlackFriday(date?)`            | Whether a day, today by default, is Black Friday                                          |
| `daysUntilNextBlackFriday(from?)` | Calendar days until the next one: `0` on the day itself, never negative                   |
| `daysUntilBlackFriday(year?)`     | Calendar days until the one of a year: `0` on the day itself, negative once it has passed |

Dates are at midnight in the local time zone.

## Features

- No dependencies
- Simple and efficient
- Works in both Node.js and browser environments

## License

[MIT](LICENSE)
