# Debounce

- **Link:** https://www.greatfrontend.com/interviews/study/gfe75/questions/javascript
- **Difficulty:** medium
- **Status:** done
- **Started:** 2026-12-08

## Problem

Implement `debounce(func, wait)`. It returns a function that delays calling `func` until `wait` ms have passed since the last time the debounced function was called. Calling it again during the wait cancels the pending call and restarts the timer. When `func` finally runs, it gets the arguments and `this` from the last call.

## Approach

- Keep one `timerID` in a closure, so each debounced function has its own timer.
- On every call, `clearTimeout` the pending timer and start a new `setTimeout` for `wait` ms.
- When the timer fires, call `func.apply(this, args)` with the last call's `this` and arguments.
- The returned function is a regular `function`, so it gets `this` from the call site. The `setTimeout` callback is an arrow function, so it reuses that `this`.

## Complexity

- Time: O(1) per call
- Space: O(1): one timer ID, plus the last call's arguments held by the pending callback

## Learnings / gotchas

- **`apply` takes `this` first:** `fn.apply(thisArg, argsArray)`. My first attempt, `func.apply(args)`, made the array `this` and called `func` with no arguments. `fn.call(thisArg, ...args)` does the same thing with spread arguments.
- **How each kind of function gets `this`:**
  - A regular `function` gets `this` from how it's called (`obj.method()` gives `obj`).
  - An arrow function has no `this` of its own and uses the `this` of the surrounding code.
- **Wrappers need both kinds:** use a regular `function` for the returned wrapper (it receives the caller's `this`) and an arrow for the inner callback (it reuses that `this`). My second attempt had them backwards: making the wrapper an arrow meant `this` came from `debounce` itself, not from the caller.
- **TypeScript flagged the `this` bug before any test did:** the error `'this' implicitly has type 'any'` meant `this` wasn't coming from where I expected. Under `strict`, declare it as a fake first parameter: `function (this: unknown, ...args)`.
- **Generic typing for wrappers:** `<T extends (...args: any[]) => any>` with `...args: Parameters<T>` keeps the original function's argument types. Avoid the `Function` type.
- `clearTimeout(null)` and `clearTimeout(undefined)` do nothing, so the `if (timerID)` check is optional.
