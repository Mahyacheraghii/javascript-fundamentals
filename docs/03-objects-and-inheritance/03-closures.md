# Closures and Garbage Collection

## 1. Callback Functions

A **callback function** is a function passed as an argument to another function, so it can be called by that function.

```js
function x(callback) {
  callback();
}

function y() {
  console.log("Hello");
}

x(y);
```

Here, `y` is the callback function passed to `x`.

JavaScript treats functions as **first-class citizens**, meaning they can be:

- Assigned to variables.
- Passed as arguments to other functions.
- Returned from other functions.

## 2. Closures

A **closure** is a function bundled together with its lexical environment.

This means a function retains access to variables from its outer scope, even after the outer function has finished executing.

```js
function x() {
  var a = 7;

  function y() {
    console.log(a);
  }

  y();
}

x(); // 7
```

Here, `y` has access to `a` through its outer lexical environment.

### Returning a Function

```js
function x() {
  var a = 7;

  function y() {
    console.log(a);
  }

  return y;
}

var z = x();

z(); // 7
```

Why does this work?

- `x()` returns the function `y`.
- Even after `x()` finishes, `y` maintains access to its lexical environment.
- The returned function and its preserved lexical environment form a closure.

**Important:** The function itself is returned, not the entire execution context.

### Closure Use Cases

1. **Module Design Pattern:** Organizing code and keeping variables private.
2. **Currying:** Transforming a function with multiple arguments into a sequence of functions.
3. **Functions That Run Once:** Ensuring a function executes only once.
4. **Memoization:** Caching previous results to avoid repeating expensive calculations.
5. **Maintaining State in Asynchronous Operations:** Preserving variables between asynchronous callbacks.
6. **setTimeout:** Retaining access to variables used by delayed callbacks.
7. **Iterators:** Maintaining the current position or state while iterating.
8. **Data Hiding & Encapsulation:** Keeping variables private and exposing controlled ways to access them.

### Disadvantages of Closures

1. **Memory Consumption:** Variables retained by closures remain in memory as long as they're reachable.
2. **Memory Leaks:** Unnecessary references can keep objects in memory longer than needed.

Closures themselves are not memory leaks. Problems happen when references are kept unnecessarily.

### Closures with setTimeout

Consider this example:

```js
function x() {
  var i = 1;

  setTimeout(function () {
    console.log(i);
  }, 3000);

  console.log("hi");
}

x();
```

**Output:**

```text
hi
1
```

First, `hi` is printed. Three seconds later, `1` is printed.

Why?

1. `setTimeout()` registers the callback with the browser's timer mechanism.
2. The callback retains access to `i` through a closure.
3. JavaScript continues executing the next line without waiting for the timer.
4. When the timer expires, the callback is queued as a task.
5. When the Call Stack is available, the callback executes.

### Closures with var in a Loop

```js
function x() {
  for (var i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }

  console.log("hi");
}

x();
```

**Output:**

```text
hi
6
6
6
6
6
```

The numbers are printed one second apart.

**Why do we get 6 every time?**

- `var` is function-scoped, so all callbacks share the same `i` variable.
- The callbacks form closures over the same variable, not separate copies.
- By the time the callbacks execute, the loop has finished and `i` has reached `6`.
- Therefore, all callbacks print `6`.

### Solution 1: Use let

```js
function x() {
  for (let i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }

  console.log("hi");
}

x();
```

**Output:**

```text
hi
1
2
3
4
5
```

Why does this work?

- `let` is block-scoped.
- In a `for` loop, JavaScript creates a separate binding for each iteration.
- Each callback closes over its own `i` binding.

### Solution 2: Use a Closure with var

If we have to use `var`, we can create a new function scope for every iteration.

```js
function x() {
  for (var i = 1; i <= 5; i++) {
    function close(x) {
      setTimeout(function () {
        console.log(x);
      }, x * 1000);
    }

    close(i);
  }

  console.log("hi");
}

x();
```

**Why does this work?**

- Every time `close(i)` is called, a new Function Execution Context is created.
- The parameter `x` receives the current value of `i`.
- Each callback forms a closure over its own `x`.
- Therefore, each callback remembers a different value.

## 3. Garbage Collection

**Garbage Collection** is the automatic memory management process in JavaScript.(using mark and sweep algorithm)

It identifies objects that are no longer reachable and frees their memory.

Consider:

```js
function x() {
  var a = 7;
  var z = 10;

  function y() {
    console.log(a);
  }

  y();
}

x();
```

- `a` is used by `y`.
- `z` is not used by any other function.
- After `x()` finishes, its local variables can become eligible for garbage collection if nothing references them.

**Important:** `z` is not garbage-collected simply because we cannot access it outside `x()`. It becomes eligible for collection when it is no longer reachable.

Trying to access it outside the function:

```js
console.log(z); // ReferenceError
```

This happens because `z` is function-scoped, not because it has necessarily been garbage-collected.

### Mark-and-Sweep Algorithm

#### 1. Mark Phase

The garbage collector starts from the root objects (such as global objects) and follows all references to other objects.

- Every reachable object is marked as alive.
- Objects that cannot be reached from the roots remain unmarked.

#### 2. Sweep Phase

- The Garbage Collector scans the memory.
- It identifies objects that were not marked.
- Their memory is released and becomes available for reuse.

### Event Listeners & Garbage Collection

Event listeners can keep memory occupied because:

- The browser maintains a reference to the registered callback.
- The callback may retain access to its outer lexical environment through a closure.
- Variables and objects referenced by that closure may remain in memory.

Even when the Call Stack is empty, these objects can remain in memory because they are still reachable and may be needed when the event occurs.

We should remove event listeners when they are no longer needed, especially when working with dynamically created and removed elements.

```js
function handleClick() {
  console.log("Clicked");
}

button.addEventListener("click", handleClick);

// When no longer needed:
button.removeEventListener("click", handleClick);
```

Removing an event listener releases the reference held by that registration. Objects can then be garbage-collected if nothing else references them.
