# Errors and Debugging

## `try/catch/finally`

```js
try {
  JSON.parse("{invalid");
} catch (error) {
  console.error(error.message);
} finally {
  console.log("Finished");
}
```

Use `throw` to create an error.

```js
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}
```

## Debugging

- Use the browser console to inspect values.
- Set breakpoints in DevTools.
- Read the call stack from the top frame down.
- Use descriptive variable names and messages.
- Reproduce the smallest failing example first.
