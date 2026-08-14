/**
 * ================================================================
 * UTILS.JS — JavaScript Utility Functions Library
 * ================================================================
 * A dependency-free collection of helper functions for arrays,
 * strings, dates, and numbers/currency.
 *
 * Usage:
 *   Drop this file into any page with <script src="utils.js"></script>
 *   and call functions from the global `Utils` namespace, e.g.:
 *
 *     Utils.array.chunk([1,2,3,4,5], 2);   // [[1,2],[3,4],[5]]
 *     Utils.string.slugify("Hello World"); // "hello-world"
 *     Utils.date.daysBetween(a, b);
 *     Utils.number.formatCurrency(1999.9); // "$1,999.90"
 *
 *   Open this file (or any page that loads it) and test directly
 *   in the browser DevTools console — every function is reachable
 *   through the Utils object, no imports required.
 * ================================================================
 */

const Utils = {};

/* ================================================================
   1. ARRAY UTILITIES — Utils.array.*
   ================================================================ */
Utils.array = {

  /**
   * Splits an array into chunks of a given size.
   * @param {Array} arr - The array to split.
   * @param {number} size - Max length of each chunk (must be > 0).
   * @returns {Array[]} An array of chunks. Empty array if input is invalid.
   * @example
   * Utils.array.chunk([1,2,3,4,5], 2); // [[1,2],[3,4],[5]]
   */
  chunk(arr, size) {
    if (!Array.isArray(arr) || !Number.isInteger(size) || size <= 0) return [];
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  },

  /**
   * Removes duplicate values from an array (uses strict equality).
   * @param {Array} arr - The array to deduplicate.
   * @returns {Array} A new array with duplicates removed.
   * @example
   * Utils.array.unique([1, 2, 2, 3, 1]); // [1, 2, 3]
   */
  unique(arr) {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
  },

  /**
   * Flattens a nested array to a specified depth.
   * @param {Array} arr - The array to flatten.
   * @param {number} [depth=Infinity] - How many levels deep to flatten.
   * @returns {Array} The flattened array. Empty array if input is invalid.
   * @example
   * Utils.array.flatten([1, [2, [3, 4]]], 1); // [1, 2, [3, 4]]
   */
  flatten(arr, depth = Infinity) {
    if (!Array.isArray(arr)) return [];
    return arr.flat(depth);
  },

  /**
   * Groups array items into an object keyed by the result of a callback.
   * @param {Array} arr - The array to group.
   * @param {Function} keyFn - Function that returns the grouping key for an item.
   * @returns {Object.<string, Array>} An object mapping each key to its matching items.
   * @example
   * Utils.array.groupBy([1,2,3,4], n => n % 2 === 0 ? "even" : "odd");
   * // { odd: [1,3], even: [2,4] }
   */
  groupBy(arr, keyFn) {
    if (!Array.isArray(arr) || typeof keyFn !== 'function') return {};
    return arr.reduce((groups, item) => {
      const key = keyFn(item);
      (groups[key] = groups[key] || []).push(item);
      return groups;
    }, {});
  },

  /**
   * Returns a new array of numbers sorted ascending, or descending if specified.
   * Non-numeric arrays are sorted with default string comparison.
   * @param {Array} arr - The array to sort.
   * @param {boolean} [descending=false] - Sort descending instead of ascending.
   * @returns {Array} A new sorted array (does not mutate the original).
   * @example
   * Utils.array.sortBy([3, 1, 2]); // [1, 2, 3]
   */
  sortBy(arr, descending = false) {
    if (!Array.isArray(arr)) return [];
    const copy = [...arr];
    copy.sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return a - b;
      return String(a).localeCompare(String(b));
    });
    return descending ? copy.reverse() : copy;
  },

  /**
   * Returns the sum of all numeric values in an array. Non-numeric values are ignored.
   * @param {number[]} arr - Array of numbers.
   * @returns {number} The sum, or 0 for an empty/invalid array.
   * @example
   * Utils.array.sum([1, 2, 3]); // 6
   */
  sum(arr) {
    if (!Array.isArray(arr)) return 0;
    return arr.reduce((total, n) => (typeof n === 'number' && !isNaN(n) ? total + n : total), 0);
  },

  /**
   * Returns the average of all numeric values in an array.
   * @param {number[]} arr - Array of numbers.
   * @returns {number} The average, or 0 for an empty/invalid array.
   * @example
   * Utils.array.average([2, 4, 6]); // 4
   */
  average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return Utils.array.sum(arr) / arr.length;
  },

  /**
   * Returns the elements present in both arrays.
   * @param {Array} a - First array.
   * @param {Array} b - Second array.
   * @returns {Array} Elements common to both arrays.
   * @example
   * Utils.array.intersection([1,2,3], [2,3,4]); // [2,3]
   */
  intersection(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return [];
    const setB = new Set(b);
    return [...new Set(a)].filter(item => setB.has(item));
  },

  /**
   * Returns a random sample of `count` unique items from an array.
   * @param {Array} arr - The source array.
   * @param {number} [count=1] - Number of items to sample.
   * @returns {Array} A new array of randomly picked items.
   * @example
   * Utils.array.sample([1,2,3,4,5], 2); // e.g. [4, 1]
   */
  sample(arr, count = 1) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.max(0, count));
  }
};

/* ================================================================
   2. STRING UTILITIES — Utils.string.*
   ================================================================ */
Utils.string = {

  /**
   * Capitalizes the first letter of a string; leaves the rest unchanged.
   * @param {string} str - The input string.
   * @returns {string} The capitalized string, or "" for invalid input.
   * @example
   * Utils.string.capitalize("hello world"); // "Hello world"
   */
  capitalize(str) {
    if (typeof str !== 'string' || str.length === 0) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Converts a string to Title Case (capitalizes each word).
   * @param {string} str - The input string.
   * @returns {string} The title-cased string.
   * @example
   * Utils.string.titleCase("the great gatsby"); // "The Great Gatsby"
   */
  titleCase(str) {
    if (typeof str !== 'string' || str.length === 0) return '';
    return str
      .toLowerCase()
      .split(' ')
      .map(word => Utils.string.capitalize(word))
      .join(' ');
  },

  /**
   * Truncates a string to a max length, appending a suffix if cut short.
   * @param {string} str - The input string.
   * @param {number} maxLength - Maximum length before truncation.
   * @param {string} [suffix="..."] - Text appended when truncated.
   * @returns {string} The original or truncated string.
   * @example
   * Utils.string.truncate("Hello there, world!", 8); // "Hello th..."
   */
  truncate(str, maxLength, suffix = '...') {
    if (typeof str !== 'string') return '';
    if (!Number.isFinite(maxLength) || maxLength < 0) return str;
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + suffix;
  },

  /**
   * Converts a string into a URL-friendly slug.
   * @param {string} str - The input string.
   * @returns {string} A lowercase, hyphenated slug.
   * @example
   * Utils.string.slugify("Hello, World! 2026"); // "hello-world-2026"
   */
  slugify(str) {
    if (typeof str !== 'string') return '';
    return str
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },

  /**
   * Converts a camelCase or PascalCase string to snake_case.
   * @param {string} str - The input string.
   * @returns {string} The snake_case string.
   * @example
   * Utils.string.camelToSnake("myVariableName"); // "my_variable_name"
   */
  camelToSnake(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
  },

  /**
   * Converts a snake_case or kebab-case string to camelCase.
   * @param {string} str - The input string.
   * @returns {string} The camelCase string.
   * @example
   * Utils.string.toCamelCase("my_variable-name"); // "myVariableName"
   */
  toCamelCase(str) {
    if (typeof str !== 'string') return '';
    return str
      .toLowerCase()
      .replace(/[_-]+(.)?/g, (_, ch) => (ch ? ch.toUpperCase() : ''));
  },

  /**
   * Reverses the characters in a string.
   * @param {string} str - The input string.
   * @returns {string} The reversed string.
   * @example
   * Utils.string.reverse("hello"); // "olleh"
   */
  reverse(str) {
    if (typeof str !== 'string') return '';
    return str.split('').reverse().join('');
  },

  /**
   * Counts the number of words in a string (whitespace-separated).
   * @param {string} str - The input string.
   * @returns {number} The word count. 0 for empty/invalid input.
   * @example
   * Utils.string.wordCount("The quick brown fox"); // 4
   */
  wordCount(str) {
    if (typeof str !== 'string' || str.trim().length === 0) return 0;
    return str.trim().split(/\s+/).length;
  },

  /**
   * Strips HTML tags from a string, leaving plain text.
   * @param {string} str - The input string containing HTML.
   * @returns {string} The plain text with tags removed.
   * @example
   * Utils.string.stripHtml("<p>Hello <b>world</b></p>"); // "Hello world"
   */
  stripHtml(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/<[^>]*>/g, '');
  }
};

/* ================================================================
   3. DATE UTILITIES — Utils.date.*
   ================================================================ */
Utils.date = {

  /**
   * Checks whether a value is a valid Date object.
   * @param {*} date - The value to check.
   * @returns {boolean} True if `date` is a valid Date instance.
   * @example
   * Utils.date.isValidDate(new Date("invalid")); // false
   */
  isValidDate(date) {
    return date instanceof Date && !isNaN(date.getTime());
  },

  /**
   * Formats a date as a readable string, e.g. "28 July 2026".
   * @param {Date} date - The date to format.
   * @param {string} [locale="en-GB"] - Locale used for formatting.
   * @returns {string} The formatted date, or "" if invalid.
   * @example
   * Utils.date.formatDate(new Date(2026, 6, 28)); // "28 July 2026"
   */
  formatDate(date, locale = 'en-GB') {
    if (!Utils.date.isValidDate(date)) return '';
    return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  },

  /**
   * Returns the number of whole days between two dates (always positive).
   * @param {Date} dateA - The first date.
   * @param {Date} dateB - The second date.
   * @returns {number} The number of days between the two dates, or NaN if invalid.
   * @example
   * Utils.date.daysBetween(new Date(2026,0,1), new Date(2026,0,11)); // 10
   */
  daysBetween(dateA, dateB) {
    if (!Utils.date.isValidDate(dateA) || !Utils.date.isValidDate(dateB)) return NaN;
    const MS_PER_DAY = 1000 * 60 * 60 * 24;
    const diff = Math.abs(dateB.setHours(0, 0, 0, 0) - dateA.setHours(0, 0, 0, 0));
    return Math.round(diff / MS_PER_DAY);
  },

  /**
   * Returns a new Date offset by a number of days (can be negative).
   * @param {Date} date - The starting date.
   * @param {number} days - Number of days to add (negative subtracts).
   * @returns {Date|null} A new Date instance, or null if invalid input.
   * @example
   * Utils.date.addDays(new Date(2026,0,1), 5); // Date for 2026-01-06
   */
  addDays(date, days) {
    if (!Utils.date.isValidDate(date) || !Number.isFinite(days)) return null;
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  },

  /**
   * Checks whether a date falls on today's calendar date.
   * @param {Date} date - The date to check.
   * @returns {boolean} True if the date is today.
   * @example
   * Utils.date.isToday(new Date()); // true
   */
  isToday(date) {
    if (!Utils.date.isValidDate(date)) return false;
    const today = new Date();
    return date.getFullYear() === today.getFullYear() &&
           date.getMonth() === today.getMonth() &&
           date.getDate() === today.getDate();
  },

  /**
   * Checks whether a date falls on a Saturday or Sunday.
   * @param {Date} date - The date to check.
   * @returns {boolean} True if the date is a weekend day.
   * @example
   * Utils.date.isWeekend(new Date(2026, 6, 25)); // depends on the day
   */
  isWeekend(date) {
    if (!Utils.date.isValidDate(date)) return false;
    const day = date.getDay();
    return day === 0 || day === 6;
  },

  /**
   * Describes a past date in relative terms, e.g. "3 days ago", "just now".
   * @param {Date} date - The date to describe (should be in the past).
   * @returns {string} A human-readable relative time string.
   * @example
   * Utils.date.getRelativeTime(new Date(Date.now() - 86400000)); // "1 day ago"
   */
  getRelativeTime(date) {
    if (!Utils.date.isValidDate(date)) return '';
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
    const years = Math.floor(months / 12);
    return `${years} year${years === 1 ? '' : 's'} ago`;
  }
};

/* ================================================================
   4. NUMBER & CURRENCY UTILITIES — Utils.number.*
   ================================================================ */
Utils.number = {

  /**
   * Formats a number as a currency string.
   * @param {number} value - The numeric amount.
   * @param {string} [currency="USD"] - ISO currency code.
   * @param {string} [locale="en-US"] - Locale used for formatting.
   * @returns {string} The formatted currency string, or "" if invalid.
   * @example
   * Utils.number.formatCurrency(1999.9); // "$1,999.90"
   */
  formatCurrency(value, currency = 'USD', locale = 'en-US') {
    if (typeof value !== 'number' || isNaN(value)) return '';
    try {
      return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
    } catch (err) {
      console.error('Utils.number.formatCurrency: invalid currency/locale', err);
      return '';
    }
  },

  /**
   * Parses a currency-formatted string back into a plain number.
   * Strips currency symbols, commas, and whitespace.
   * @param {string} str - The formatted currency string, e.g. "$1,999.90".
   * @returns {number} The parsed number, or NaN if it can't be parsed.
   * @example
   * Utils.number.parseCurrency("$1,999.90"); // 1999.9
   */
  parseCurrency(str) {
    if (typeof str !== 'string') return NaN;
    const cleaned = str.replace(/[^0-9.-]+/g, '');
    return cleaned === '' ? NaN : parseFloat(cleaned);
  },

  /**
   * Formats a number with thousands separators (no currency symbol).
   * @param {number} value - The number to format.
   * @param {string} [locale="en-US"] - Locale used for formatting.
   * @returns {string} The formatted number string.
   * @example
   * Utils.number.withCommas(1234567); // "1,234,567"
   */
  withCommas(value, locale = 'en-US') {
    if (typeof value !== 'number' || isNaN(value)) return '';
    return new Intl.NumberFormat(locale).format(value);
  },

  /**
   * Restricts a number to a given range.
   * @param {number} value - The number to clamp.
   * @param {number} min - The minimum allowed value.
   * @param {number} max - The maximum allowed value.
   * @returns {number} The clamped value.
   * @example
   * Utils.number.clamp(15, 0, 10); // 10
   */
  clamp(value, min, max) {
    if (typeof value !== 'number' || isNaN(value)) return NaN;
    return Math.min(Math.max(value, min), max);
  },

  /**
   * Rounds a number to a given number of decimal places.
   * @param {number} value - The number to round.
   * @param {number} [decimals=2] - Number of decimal places.
   * @returns {number} The rounded number.
   * @example
   * Utils.number.roundTo(3.14159, 2); // 3.14
   */
  roundTo(value, decimals = 2) {
    if (typeof value !== 'number' || isNaN(value)) return NaN;
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
  },

  /**
   * Converts a decimal fraction to a percentage string.
   * @param {number} value - The decimal value (e.g. 0.256).
   * @param {number} [decimals=0] - Decimal places to show.
   * @returns {string} The formatted percentage, e.g. "25.6%".
   * @example
   * Utils.number.toPercentage(0.256, 1); // "25.6%"
   */
  toPercentage(value, decimals = 0) {
    if (typeof value !== 'number' || isNaN(value)) return '';
    return `${(value * 100).toFixed(decimals)}%`;
  },

  /**
   * Returns a random integer between min and max, inclusive.
   * @param {number} min - The minimum value.
   * @param {number} max - The maximum value.
   * @returns {number} A random integer in the range [min, max].
   * @example
   * Utils.number.randomInt(1, 6); // e.g. 4
   */
  randomInt(min, max) {
    if (!Number.isFinite(min) || !Number.isFinite(max)) return NaN;
    const lo = Math.ceil(Math.min(min, max));
    const hi = Math.floor(Math.max(min, max));
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
  }
};

/* ================================================================
   EXAMPLE USAGE DEMONSTRATIONS
   Run this file in a browser (via a <script> tag) and open the
   console to see every function exercised with sample input/output.
   ================================================================ */
(function runExamples() {
  console.log('%c--- Utils.array ---', 'font-weight:bold;color:#3F5B76');
  console.log('chunk([1,2,3,4,5], 2) =>', Utils.array.chunk([1, 2, 3, 4, 5], 2));
  console.log('unique([1,2,2,3,1]) =>', Utils.array.unique([1, 2, 2, 3, 1]));
  console.log('flatten([1,[2,[3,4]]],1) =>', Utils.array.flatten([1, [2, [3, 4]]], 1));
  console.log('groupBy([1,2,3,4], isEven) =>', Utils.array.groupBy([1, 2, 3, 4], n => (n % 2 === 0 ? 'even' : 'odd')));
  console.log('sortBy([3,1,2]) =>', Utils.array.sortBy([3, 1, 2]));
  console.log('sum([1,2,3]) =>', Utils.array.sum([1, 2, 3]));
  console.log('average([2,4,6]) =>', Utils.array.average([2, 4, 6]));
  console.log('intersection([1,2,3],[2,3,4]) =>', Utils.array.intersection([1, 2, 3], [2, 3, 4]));
  console.log('sample([1,2,3,4,5], 2) =>', Utils.array.sample([1, 2, 3, 4, 5], 2));

  console.log('%c--- Utils.string ---', 'font-weight:bold;color:#587F6F');
  console.log('capitalize("hello world") =>', Utils.string.capitalize('hello world'));
  console.log('titleCase("the great gatsby") =>', Utils.string.titleCase('the great gatsby'));
  console.log('truncate("Hello there, world!", 8) =>', Utils.string.truncate('Hello there, world!', 8));
  console.log('slugify("Hello, World! 2026") =>', Utils.string.slugify('Hello, World! 2026'));
  console.log('camelToSnake("myVariableName") =>', Utils.string.camelToSnake('myVariableName'));
  console.log('toCamelCase("my_variable-name") =>', Utils.string.toCamelCase('my_variable-name'));
  console.log('reverse("hello") =>', Utils.string.reverse('hello'));
  console.log('wordCount("The quick brown fox") =>', Utils.string.wordCount('The quick brown fox'));
  console.log('stripHtml("<p>Hello <b>world</b></p>") =>', Utils.string.stripHtml('<p>Hello <b>world</b></p>'));

  console.log('%c--- Utils.date ---', 'font-weight:bold;color:#C99A2E');
  const sampleDate = new Date(2026, 6, 28); // 28 July 2026
  console.log('formatDate(28 Jul 2026) =>', Utils.date.formatDate(sampleDate));
  console.log('daysBetween(Jan 1, Jan 11 2026) =>', Utils.date.daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 11)));
  console.log('addDays(Jan 1 2026, 5) =>', Utils.date.addDays(new Date(2026, 0, 1), 5));
  console.log('isToday(new Date()) =>', Utils.date.isToday(new Date()));
  console.log('isWeekend(28 Jul 2026) =>', Utils.date.isWeekend(sampleDate));
  console.log('getRelativeTime(1 day ago) =>', Utils.date.getRelativeTime(new Date(Date.now() - 86400000)));

  console.log('%c--- Utils.number ---', 'font-weight:bold;color:#B2593E');
  console.log('formatCurrency(1999.9) =>', Utils.number.formatCurrency(1999.9));
  console.log('parseCurrency("$1,999.90") =>', Utils.number.parseCurrency('$1,999.90'));
  console.log('withCommas(1234567) =>', Utils.number.withCommas(1234567));
  console.log('clamp(15, 0, 10) =>', Utils.number.clamp(15, 0, 10));
  console.log('roundTo(3.14159, 2) =>', Utils.number.roundTo(3.14159, 2));
  console.log('toPercentage(0.256, 1) =>', Utils.number.toPercentage(0.256, 1));
  console.log('randomInt(1, 6) =>', Utils.number.randomInt(1, 6));
})();

// Expose to window explicitly for browsers, and export for Node/CommonJS
// environments so the same file can be tested outside the browser too.
if (typeof window !== 'undefined') {
  window.Utils = Utils;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Utils;
}