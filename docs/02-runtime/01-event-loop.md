## Event Loop

### 1. Call Stack & Execution Context

- JavaScript is **single-threaded**, meaning it executes one piece of JavaScript code at a time.
- The **Call Stack** is part of the JavaScript engine. It keeps track of the execution contexts.
- When a JavaScript program starts running, a **Global Execution Context (GEC)** is created and pushed onto the Call Stack.
- The code inside the GEC is executed synchronously, line by line.
- Whenever a function is called, a new **Function Execution Context (FEC)** is created and pushed onto the Call Stack.
- When a function finishes executing, its execution context is popped off the stack.
- When the program finishes, the GEC is also popped off the Call Stack.

### 2. JavaScript Engine, Browser & Web APIs

- The JavaScript engine runs JavaScript code and contains components such as the Call Stack and Heap.
- In a browser, the JavaScript engine works alongside the browser's Web APIs.
- Web APIs provide access to browser features such as:
  - Timers (`setTimeout`, `setInterval`)
  - DOM APIs
  - `fetch`
  - Local Storage
  - `location` and `URL`

- These browser features can be accessed through the global object, which is `window` in browsers. For example, `window.setTimeout()`.

### 3. Callback Queue (Task Queue)

Let's say we use `setTimeout` with a delay of 5 seconds:

1. The `setTimeout` function is called and registers its callback with the browser's timer API.
2. The rest of the synchronous code continues executing.
3. Once the timer expires, the callback is moved to the **Callback Queue (Task Queue)**.
4. The **Event Loop** checks whether the Call Stack is empty.
5. If the Call Stack is empty, the Event Loop moves the callback from the queue to the Call Stack.
6. A new Function Execution Context is created, and the callback gets executed.

**Important:** `setTimeout` does not guarantee that the callback runs exactly after 5 seconds. It only guarantees that it won't be scheduled before the delay has passed.

### 4. Microtask Queue

- When a Promise is fulfilled or rejected, its corresponding `.then()`, `.catch()`, or `.finally()` callback is scheduled in the **Microtask Queue**.
- The Microtask Queue has a higher priority than the Callback Queue (Task Queue).
- Once the Call Stack becomes empty, the Event Loop processes all pending microtasks before moving on to the next task.

### 5. Mutation Observer

- `MutationObserver` is a Web API that allows us to observe changes in the DOM tree.
- For example, it can detect when an element is added, removed, or modified.
- When a DOM mutation is detected, its callback is scheduled in the **Microtask Queue**, not the Callback Queue.

### 6. Event Loop & Execution Priority

When there is synchronous code, microtasks, and tasks waiting to be executed:

1. Synchronous code runs first until the Call Stack becomes empty.
2. The Event Loop processes all pending microtasks.
3. Once the Microtask Queue is empty, the browser can process the next task from the Callback Queue.
4. This cycle continues.

**Important:** If microtasks keep adding new microtasks and the queue never becomes empty, tasks in the Callback Queue may experience starvation (they may never get a chance to execute).
