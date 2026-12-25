# Async/Await in JavaScript

## 1. What is `async`?

The `async` keyword is used to declare an asynchronous function. **An async function always returns a Promise.**

- If we return a regular value, JavaScript automatically wraps it in a fulfilled Promise.
- If we return a Promise, the async function adopts that Promise's state and result.

```js
async function getData() {
  return "Namaste";
}

const data = getData();

data.then((res) => console.log(res));
```

Even though we return a string, `getData()` returns a Promise that fulfills with `"Namaste"`.

---

## 2. What is `await`?

`await` is used to wait for a Promise to settle and get its result. It can be used inside an `async` function, and also at the top level of JavaScript modules.

When JavaScript encounters `await`, it suspends the execution of the current async function until the Promise settles.

- If the Promise is fulfilled, `await` returns its fulfillment value.
- If the Promise is rejected, `await` throws the rejection reason.

```js
const p = new Promise((resolve, reject) => {
  resolve("Resolved!");
});

async function handlePromise() {
  const val = await p;
  console.log(val);
}

handlePromise();
```

---

## 3. `async/await` vs `.then()`

`async/await` and `.then()` are both ways to handle Promises in JavaScript. The main difference is how they manage the flow of execution.

With `async/await`, the execution of the async function is suspended at `await` until the Promise settles, and then continues with the next line, making the code look more like synchronous code.

With `.then()`, a callback is registered to run when the Promise is fulfilled, but the rest of the function continues executing without waiting.

Neither blocks the JavaScript thread; they only handle asynchronous operations differently.

### Using `async/await`

```js
const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise Resolved Value!!");
  }, 10000);
});

async function handlePromise() {
  const val = await p;
  console.log("Namaste JavaScript");
  console.log(val);
}

handlePromise();
```

**What happens behind the scenes?**

When JavaScript encounters `await`, the execution of the `handlePromise` function is suspended(poped out of the call stack), and the function yields control back to the JavaScript runtime. The main thread is not blocked, so other tasks can continue running.

Once the Promise settles, the function resumes execution(pushed in to the call stacj) from the line after `await`.

**Output after 10 seconds:**

```text
Namaste JavaScript
Promise Resolved Value!!
```

### Using `.then()`

```js
function getData() {
  p.then((res) => console.log(res));
  console.log("Namaste JavaScript");
}

getData();
```

**What happens?**

`.then()` registers a callback to be executed when the Promise is fulfilled. It doesn't suspend the execution of the function, so the next line runs immediately.

**Output:**

```text
Namaste JavaScript

// 10 seconds later:
Promise Resolved Value!!
```

---

## 4. Fetch API and Promises

`fetch()` returns a Promise that fulfills with a `Response` object when the response is received.

The `Response` object contains a body, which is typically a readable stream. We can use `.json()` to read the body and parse it as JSON.

**Important:** `.json()` also returns a Promise because reading and processing the response body is an asynchronous operation.

### Using `async/await`

```js
const API_URL = "https://api.github.com/users/mahyacheraghii";

async function getData() {
  const response = await fetch(API_URL);
  const jsonValue = await response.json();

  console.log(jsonValue);
}

getData();
```

### Using `.then()`

```js
fetch(API_URL)
  .then((res) => res.json())
  .then((data) => console.log(data));
```

---

## 5. `async/await` vs Promise chains

`async/await` is built on top of Promises. It's mainly a different syntax for working with asynchronous code.

- `async/await` makes asynchronous code easier to read and write, especially when multiple asynchronous operations depend on each other.
- `.then()` uses Promise chaining to handle asynchronous results.
- Both approaches use Promises under the hood.
- `async/await` doesn't eliminate Promises or make asynchronous operations synchronous.

---

## 6. Error handling with `async/await`

When using `async/await`, we can use `try/catch` to handle errors, similar to how we handle errors in synchronous code.

If an awaited Promise rejects, the rejection is thrown as an exception, which can be caught by the `catch` block.

```js
async function fetchData() {
  try {
    const response = await fetch(url);
    const value = await response.json();

    console.log(value);
  } catch (err) {
    console.log(err);
  }
}
```

### Another way to handle errors

Since an async function returns a Promise, we can also handle its rejection using `.catch()` outside the function.

```js
async function fetchData() {
  const response = await fetch(url);
  const value = await response.json();

  console.log(value);
}

fetchData().catch((err) => console.log(err));
```

This works because `fetchData()` itself returns a Promise.

**Note:** `fetch()` does not reject automatically for HTTP errors such as 404 or 500. We should check `response.ok` if we want to handle those as errors.
