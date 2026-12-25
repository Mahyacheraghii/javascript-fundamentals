# JavaScript: `setTimeout()` and `setInterval()`

## 1. Introduction

JavaScript provides two timer functions:

- `setTimeout()` runs a callback **once**, after a specified delay.
- `setInterval()` runs a callback **repeatedly**, with a specified delay between scheduled executions.

They are commonly used for delayed actions, clocks, countdowns, polling, and temporary UI messages.

> Important: A timer delay is a *minimum waiting time*, not a guarantee that the callback will run at that exact moment. JavaScript runs the callback when its timer task can be processed by the event loop.

---

## 2. `setTimeout()`

### Syntax

```js
const timerId = setTimeout(callback, delay, arg1, arg2, ...);
```

| Argument | Meaning |
|---|---|
| `callback` | The function to run after the delay |
| `delay` | Delay in milliseconds |
| `arg1, arg2, ...` | Optional arguments passed to the callback |

The delay is measured in **milliseconds**:

- `1000` = 1 second
- `2000` = 2 seconds
- `500` = half a second

### Basic example

```js
console.log("Start");

setTimeout(() => {
  console.log("This runs after the delay");
}, 2000);

console.log("End");
```

Output:

```text
Start
End
This runs after the delay
```

Why?

`setTimeout()` does not pause the whole program. It registers a timer and lets JavaScript continue executing the next lines. When the delay has passed, the callback becomes eligible to run and is handled by the event loop.

### Passing arguments to the callback

You can pass extra arguments after the delay:

```js
function greet(name) {
  console.log(`Hello, ${name}`);
}

setTimeout(greet, 1000, "Mahya");
```

You can also use an arrow function:

```js
setTimeout(() => greet("Mahya"), 1000);
```

### `setTimeout()` runs only once

```js
setTimeout(() => {
  console.log("Hello");
}, 1000);
```

This callback runs once. It does not repeat automatically.

---

## 3. `clearTimeout()`

`setTimeout()` returns a timer ID (also called a timer handle). Save it when you may need to cancel the scheduled callback.

### Syntax

```js
clearTimeout(timerId);
```

### Example

```js
const timerId = setTimeout(() => {
  console.log("You will not see this message");
}, 3000);

clearTimeout(timerId);
```

The timeout is cancelled before its callback runs.

### Practical example: cancel a delayed action

```js
let timerId;

function showMessage() {
  timerId = setTimeout(() => {
    console.log("Your session is about to expire");
  }, 5000);
}

function cancelMessage() {
  clearTimeout(timerId);
}

showMessage();

// Imagine the user takes an action before five seconds pass:
cancelMessage();
```

This is useful for dismissing a delayed action when it is no longer needed.

---

## 4. `setInterval()`

### Syntax

```js
const intervalId = setInterval(callback, delay, arg1, arg2, ...);
```

Its arguments work like `setTimeout()`, but the callback is scheduled repeatedly.

### Basic example

```js
setInterval(() => {
  console.log("Hello");
}, 1000);
```

The callback is scheduled approximately every second, until the interval is cancelled or the environment stops it.

### Example: a simple counter

```js
let count = 0;

const intervalId = setInterval(() => {
  count++;
  console.log(count);

  if (count === 5) {
    clearInterval(intervalId);
  }
}, 1000);
```

Output:

```text
1
2
3
4
5
```

The interval is cleared after the fifth execution.

### Important: `setInterval()` does not wait for asynchronous work to finish

```js
setInterval(async () => {
  await fetch("/api/data");
  console.log("Request finished");
}, 1000);
```

If a request takes longer than one second, another interval callback can start before the previous request has finished. The requests can overlap.

For work that must finish before the next run starts, recursive `setTimeout()` is often a better choice (see Section 7).

---

## 5. `clearInterval()`

Use `clearInterval()` to stop an interval.

```js
const intervalId = setInterval(() => {
  console.log("Running...");
}, 1000);

// Stop it after five seconds
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Interval stopped");
}, 5000);
```

Once cleared, the interval will not schedule future executions.

---

## 6. `setTimeout()` vs. `setInterval()`

| Feature | `setTimeout()` | `setInterval()` |
|---|---|---|
| Runs | Once | Repeatedly |
| Stops automatically | After its callback runs | No |
| Cancellation | `clearTimeout()` | `clearInterval()` |
| Common use | Delayed action | Repeated action |
| Example | Hide a message after 3 seconds | Update a clock every second |

### Which one should you use?

Use `setTimeout()` when you want to:

- Show a notification after a delay.
- Run something once after a user action.
- Delay a redirect.
- Retry an operation after waiting.

Use `setInterval()` when you want to:

- Update a clock.
- Refresh a UI periodically.
- Run a simple repeated check.
- Update a counter at regular intervals.

For repeated asynchronous work, consider recursive `setTimeout()` instead of `setInterval()`.

---

## 7. Recursive `setTimeout()` vs. `setInterval()`

You can create repeated execution by scheduling another timeout from inside the callback.

```js
function repeat() {
  console.log("Running...");

  setTimeout(repeat, 1000);
}

setTimeout(repeat, 1000);
```

This is called **recursive `setTimeout()`**.

### The difference

With `setInterval()`, the next execution is scheduled on a recurring timer, whether or not asynchronous work from the previous callback has finished.

With recursive `setTimeout()`, you schedule the next execution yourself. When you put the next `setTimeout()` after an `await`, the next run is scheduled only after that asynchronous work finishes.

```js
async function poll() {
  try {
    const response = await fetch("/api/status");
    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error("Polling failed:", error);
  } finally {
    // Start the next wait after the current request finishes
    setTimeout(poll, 3000);
  }
}

poll();
```

This avoids overlapping requests from this polling loop.

**Timing difference:**

- `setInterval(callback, 3000)`: aims to schedule callbacks on a recurring 3-second interval. If a callback takes a while, executions may overlap when asynchronous work is involved.
- Recursive `setTimeout()` with a 3000 ms delay after the work: waits 3 seconds *after the work finishes* before starting the next run.

---

## 8. Timers and the Event Loop

JavaScript normally executes one task at a time on its main thread. Timer callbacks do not interrupt currently running synchronous code.

### Example

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

Output:

```text
A
C
B
```

Even with a delay of `0`, the callback does not run immediately. It is scheduled to run after the current synchronous code has finished and the event loop can process the timer task.

### Timers and Promises (microtasks)

Promise callbacks (such as `.then()` and code after `await`) are handled as microtasks. After the current synchronous task finishes, microtasks are generally processed before the next timer task.

```js
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```text
Start
End
Promise
Timeout
```

The order is:

1. Synchronous code runs.
2. Promise microtasks run.
3. The timer callback runs when its timer task is processed.

---

## 9. Why does a timer sometimes run later than expected?

A delay is not an exact execution time.

```js
setTimeout(() => {
  console.log("Done");
}, 1000);
```

This means the callback should not become eligible before the delay has passed. It may run later if:

- The main thread is busy executing other code.
- Other tasks are waiting in the event loop.
- The browser throttles timers in background tabs or inactive pages.
- The environment applies timer limits or scheduling policies.

Do not use JavaScript timers as precise clocks or for real-time guarantees.

---

## 10. Common mistakes

### Mistake 1: Calling the function instead of passing it

Incorrect:

```js
setTimeout(greet(), 1000);
```

This calls `greet()` immediately and passes its return value to `setTimeout()`.

Correct:

```js
setTimeout(greet, 1000);
```

Or, when you need arguments:

```js
setTimeout(() => greet("Mahya"), 1000);
```

### Mistake 2: Expecting `setTimeout()` to pause execution

`setTimeout()` registers a timer and allows the rest of the code to continue. It does not pause JavaScript for the specified duration.

### Mistake 3: Forgetting to clear an interval

```js
setInterval(updateClock, 1000);
```

This keeps scheduling callbacks until it is cleared. In a UI, remember to clean up timers when the component or feature no longer needs them.

### Mistake 4: Assuming `setInterval()` waits for an async callback

An `async` callback returns a Promise. `setInterval()` does not wait for that Promise to settle before scheduling future callbacks. Use recursive `setTimeout()` when you need non-overlapping work.

### Mistake 5: Losing `this` when passing a method

```js
const user = {
  name: "Mahya",
  greet() {
    console.log(this.name);
  }
};

setTimeout(user.greet, 1000);
```

Passing `user.greet` this way does not preserve `user` as the method's `this` value.

Use an arrow function:

```js
setTimeout(() => user.greet(), 1000);
```

Or bind the method:

```js
setTimeout(user.greet.bind(user), 1000);
```

---

## 11. Timers in React

In React, timers are often used inside `useEffect()`. The cleanup function should clear the timer when the effect is cleaned up.

### `setInterval()` example

```jsx
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(previousCount => previousCount + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return <p>{count}</p>;
}
```

Important details:

- The effect creates the interval when the component mounts.
- The callback uses a functional state update: `setCount(previousCount => previousCount + 1)`.
- The cleanup function clears the interval when the effect is cleaned up.
- Cleanup also matters when an effect is re-run.

### `setTimeout()` example

```jsx
import { useEffect, useState } from "react";

function Message() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, []);

  return visible ? <p>Hello!</p> : null;
}
```

The message becomes hidden after three seconds. The cleanup prevents the scheduled callback from running after the effect is cleaned up.

---

## 12. Browser vs. Node.js

`setTimeout()` and `setInterval()` are available in both browsers and Node.js, but their timer handles differ:

- In browsers, these functions return a numeric timer ID.
- In Node.js, they return a `Timeout` object.

You usually do not need to care about this difference when simply scheduling and clearing timers. Use the returned handle with the matching clear function.

---

## 13. Quick reference

| Function | Purpose |
|---|---|
| `setTimeout(callback, delay)` | Schedule a callback once |
| `clearTimeout(id)` | Cancel a scheduled timeout |
| `setInterval(callback, delay)` | Schedule a callback repeatedly |
| `clearInterval(id)` | Stop a recurring interval |

```js
// Run once after 2 seconds
const timeoutId = setTimeout(doSomething, 2000);

// Cancel it
clearTimeout(timeoutId);

// Run repeatedly, approximately every second
const intervalId = setInterval(updateSomething, 1000);

// Stop it
clearInterval(intervalId);
```

---

## 14. Interview questions

**1. What is the difference between `setTimeout()` and `setInterval()`?**

`setTimeout()` schedules one callback after a delay. `setInterval()` schedules callbacks repeatedly until the interval is cleared.

**2. Does `setTimeout(callback, 0)` run immediately?**

No. It schedules a timer task. The current synchronous code must finish first, and queued microtasks are processed before the next timer task.

**3. Does `setInterval()` wait for an async callback to finish?**

No. The interval does not await the Promise returned by an async callback. A later callback can start while earlier asynchronous work is still pending.

**4. How do you stop a timer?**

Use `clearTimeout()` for a timeout and `clearInterval()` for an interval.

**5. Is the delay exact?**

No. It is a minimum delay before the callback becomes eligible to run. The event loop, busy main thread, and browser scheduling can make it run later.

**6. When would you choose recursive `setTimeout()` over `setInterval()`?**

When the next run should happen only after the current work finishes, such as polling an API without overlapping requests.

**7. Why should timers be cleaned up in React?**

To prevent callbacks from continuing after an effect no longer needs them, which can cause unwanted updates or unnecessary work.

---

## Final mental model

- **`setTimeout()`** = "Run this once, after at least this much time."
- **`setInterval()`** = "Keep scheduling this repeatedly, until I stop it."
- **`clearTimeout()` / `clearInterval()`** = "Cancel the scheduled work."
- **Event loop** = "The callback runs when JavaScript is able to process its task, not by interrupting the current code."
