# Array Reduce

- **Link:** <paste GreatFrontEnd link>
- **Difficulty:** easy
- **Status:** done
- **Started:** 2026-12-08

## Problem

Implement `Array.prototype.myReduce`, which behaves like `Array.prototype.reduce`: run a
reducer callback `(previousValue, currentValue, currentIndex, array)` over each element and
return the final accumulated value, with an optional `initialValue`.

## Approach

- Decide the mode from `arguments.length >= 2` (initial value present or not), **not** from
  `initialValue === undefined`.
- Loop with a plain `for` over `0..length`, skipping holes with `i in this`.
- Keep an `accumulatorSet` flag. If there's no initial value, the first *present* element
  seeds the accumulator and the callback starts from the next element.
- If the loop ends with the flag still false (an empty array, or only holes, with no initial
  value), throw `TypeError('Reduce of empty array with no initial value')`.
- Types: augment the global `Array` inside `declare global` (the tsconfig uses
  `moduleDetection: "force"`), with two overloads that mirror `lib.d.ts`: one without an
  initial value (accumulator is `T`) and one with `initialValue: U`.

## Complexity

- Time: O(n)
- Space: O(1) extra

## Learnings / gotchas

- **"Not passed" is different from "passed `undefined`".** `[1, 2].reduce(fn, undefined)`
  calls `fn(undefined, 1)`. Use `arguments.length`, so the implementation must be a `function`,
  not an arrow function (which also gives the right `this`).
- **Empty array with no initial value must throw a `TypeError`**, not return `undefined`.
- **Sparse arrays:** native methods skip holes. Seed from the first *present* element, not
  "index 0". `[, 1, 2].reduce((a, b) => a + b)` is `3`; my first attempt gave `NaN`.
- **Hole check = `i in this`, not `Object.hasOwn`:** the spec uses HasProperty, which walks
  the prototype chain, so inherited indexed properties are visited. `hasOwn` failed GFE's
  "visits inherited indexed properties" test.
- **Use a flag, not a marker value:** any value, `undefined` included, can be valid data.
- **Two modes need two overloads:** a single `initialValue?: U` signature can't infer `U` for
  `[1, 2, 3].myReduce((a, b) => a + b)`.
- **`moduleDetection: "force"` trap:** a top-level `interface Array<T>` in a module creates a
  new local type and doesn't merge with the global one. Use `declare global { … }` + `export {}`.
  Vitest strips types without checking them, so only `tsc` shows this.
- **Spec detail:** native reduce reads `length` once at the start, so elements appended by the
  callback aren't visited. Caching `const len = this.length` would match the spec exactly.
