# How JavaScript Code Is Executed

JavaScript is **synchronous and single-threaded**, meaning it executes one piece of JavaScript code at a time on a single thread.

_Note: Asynchronous operations are handled with the help of browser APIs, the event loop, and callback queues._

---

## 1. Execution Context

An **Execution Context** is the environment in which JavaScript code is evaluated and executed.

Two main types:

- **Global Execution Context (GEC):** Created when the program starts.
- **Function Execution Context (FEC):** Created every time a function is invoked.

## 2. Global Execution Context

When JavaScript starts executing, it creates a Global Execution Context.

Before executing the code, JavaScript prepares memory for variables and functions.

```js
var name = "Mahya";

function sayHello() {
  console.log("Hello");
}
```

Conceptually, during the Creation Phase:

```text
name     → undefined
sayHello → function
```

- Variables declared with `var` are initialized with `undefined`.
- Function declarations are initialized with their function code.

This is why function declarations can be called before they appear in the code (hoisting).

## 3. Creation Phase & Execution Phase

Each Execution Context goes through two main phases:

**Creation Phase:**

- Memory is prepared for variables and functions.
- `var` variables are initialized with `undefined`.
- Function declarations are initialized with their function code.

**Execution Phase:**

JavaScript executes the code and assigns actual values:

```js
var a = 10;
var b = 20;

function add(x, y) {
  return x + y;
}
```

```text
a   → 10
b   → 20
add → function
```

Function declarations are not executed until they are invoked.

## 4. Function Invocation & Execution Context

A function is **invoked** when we call it using `()`.

```js
var square2 = square(2);

function square(n) {
  var result = n * n;
  return result;
}
```

When `square(2)` is called:

1. A new Function Execution Context is created.
2. It goes through its own Creation and Execution Phases.
3. The function returns `4`.
4. The returned value is assigned to `square2`.
5. The Function Execution Context is removed from the Call Stack.

Conceptually:

```text
Function Execution Context:

Creation Phase:
n      → 2
result → undefined

Execution Phase:
result → 4

return 4
```

## 5. Call Stack

The **Call Stack** is a stack data structure that manages JavaScript Execution Contexts.

- The Global Execution Context stays at the bottom.
- Every function call pushes a new Execution Context onto the stack.
- When a function finishes, its context is popped off the stack.

Example:

```js
function multiply(a, b) {
  return a * b;
}

function calculate() {
  return multiply(2, 3);
}

calculate();
```

Call Stack:

```text
1. calculate() is called:

┌─────────────────┐
│ calculate()     │
├─────────────────┤
│ Global Context  │
└─────────────────┘

2. multiply() is called:

┌─────────────────┐
│ multiply()      │
├─────────────────┤
│ calculate()     │
├─────────────────┤
│ Global Context  │
└─────────────────┘

3. multiply() finishes and is removed.

4. calculate() finishes and is removed.
```

## 6. Overall Execution Flow

```text
JavaScript program starts
        ↓
Global Execution Context is created
        ↓
Creation Phase
        ↓
Execution Phase
        ↓
Function is invoked
        ↓
New Function Execution Context is created
        ↓
Pushed onto Call Stack
        ↓
Creation & Execution Phases
        ↓
Function returns
        ↓
Context is popped off the Call Stack
        ↓
Previous execution continues
```

### Core Mental Model

**Function Call → New Execution Context → Push → Execute → Return → Pop → Continue**
