# Conditions in JavaScript

Conditional logic lets your code make decisions. Depending on whether a condition evaluates to `true` or `false` (or to a truthy/falsy value), JavaScript can run different code or produce different values.

## 1. `if`, `else if`, and `else`

Use `if` to run a block when a condition is true. `else if` checks another condition when the previous one wasn't met, and `else` handles everything left over.

```js
const age = 20;

if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
```

JavaScript evaluates the condition inside parentheses and converts its result to a Boolean context (truthy or falsy). The block runs only if the condition is truthy.

```js
const score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else {
  console.log("Try again");
}
```

Conditions are checked from top to bottom. As soon as a branch matches, its block runs and the rest of the chain is skipped.

### Truthy and falsy values

A condition doesn't have to be explicitly `true` or `false`. JavaScript converts its value to Boolean when it's used in a conditional context.

**Falsy values:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. (The legacy `document.all` is a special browser case.) Everything else is truthy, including `"0"`, `"false"`, `[]`, and `{}`.

```js
const username = "";

if (username) {
  console.log("Username exists");
} else {
  console.log("Username is empty"); // runs
}
```

> **Common pitfall:** Empty arrays and objects are truthy:

```js
if ([]) console.log("Runs");
if ({}) console.log("Also runs");
```

## 2. Ternary operator (`? :`)

The ternary operator is a compact expression that chooses one of two expressions based on a condition. It's often useful when assigning or returning a value.

**Syntax:**

```js
condition ? valueIfTrue : valueIfFalse;
```

```js
const age = 20;
const status = age >= 18 ? "Adult" : "Minor";

console.log(status); // "Adult"
```

Equivalent `if/else`:

```js
let status;

if (age >= 18) {
  status = "Adult";
} else {
  status = "Minor";
}
```

Because a ternary is an expression, it produces a value and can be used inside assignments, returns, or JSX.

```js
function getGreeting(isLoggedIn) {
  return isLoggedIn ? "Welcome back!" : "Please log in.";
}
```

### Nested ternaries

You can chain ternaries, but deeply nested ones can be hard to read. Prefer `if/else` when there are several branches or complex logic.

```js
const score = 75;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
```

## 3. Logical AND (`&&`) and OR (`||`)

These operators can combine conditions, but they also return operand values—not necessarily `true` or `false`.

### Logical AND (`&&`)

`a && b`: JavaScript evaluates `a`. If `a` is falsy, it returns `a` without evaluating `b` (short-circuiting). If `a` is truthy, it evaluates and returns `b`.

```js
const isLoggedIn = true;

isLoggedIn && console.log("Welcome!"); // logs Welcome!
```

This is commonly used for conditional rendering in React:

```jsx
{isLoggedIn && <p>Welcome back!</p>}
```

**Be careful with numeric values:**

```jsx
{items.length && <List items={items} />}
```

If `items.length` is `0`, React may render the number `0`. To avoid this:

```jsx
{items.length > 0 && <List items={items} />}
```

### Logical OR (`||`)

`a || b`: JavaScript evaluates `a`. If `a` is truthy, it returns `a` without evaluating `b`; otherwise it evaluates and returns `b`.

```js
const username = "";
const displayName = username || "Guest";

console.log(displayName); // "Guest"
```

This is useful for fallback values, but `||` treats all falsy values as missing, including `0`, `false`, and `""`.

```js
const volume = 0;
const defaultVolume = volume || 50;
console.log(defaultVolume); // 50 (might not be what you intended!)
```

### `||` vs Nullish Coalescing (`??`)

`??` uses the fallback only when the left side is `null` or `undefined`, not for every falsy value.

```js
const volume = 0;

console.log(volume || 50); // 50
console.log(volume ?? 50); // 0
```

Use `??` when `0`, `false`, or an empty string might be valid values and you only want to handle missing (`null`/`undefined`) data.

## 4. Optional Chaining (`?.`)

Optional chaining safely accesses a property, calls a function, or accesses an array item when the value immediately to its left might be `null` or `undefined`. Instead of throwing an error, it returns `undefined` if that value is nullish.

### Optional property access

```js
const user = {
  address: {
    city: "London",
  },
};

console.log(user.address?.city); // "London"
console.log(user.contact?.phone); // undefined
```

Without optional chaining, `user.contact.phone` would throw if `contact` is undefined. With `?.`, the chain stops and returns `undefined`.

### Optional chaining with nested properties

```js
console.log(user.address?.country?.name); // undefined if country is missing
```

Optional chaining must be used at the potentially missing part of the chain. It doesn't make the entire expression safe automatically:

```js
// If user is possibly undefined:
user?.address?.city;
```

### Optional function calls

```js
user.onLogin?.(); // calls onLogin only if it exists and is callable
```

If the property exists but isn't a function, this can still throw a TypeError.

### Optional array access

```js
const users = undefined;
console.log(users?.[0]); // undefined
```

### Optional chaining vs `&&`

```js
user && user.address && user.address.city;
user?.address?.city;
```

Optional chaining is more concise and only short-circuits for `null` or `undefined`. `&&` short-circuits for any falsy value.

> Optional chaining doesn't validate or guarantee that data exists; it simply avoids an error for nullish values at the specified part of a chain.

## Quick comparison

| Syntax | What it does | Typical use |
|---|---|---|
| `if/else` | Runs different blocks of code | Complex logic or multiple branches |
| `condition ? a : b` | Produces one of two values | Simple conditional assignment/return |
| `a && b` | Returns first falsy operand, otherwise last operand | Conditional execution/rendering |
| `a || b` | Returns first truthy operand, otherwise last operand | Fallback for any falsy value |
| `a ?? b` | Returns fallback only for `null`/`undefined` | Fallback when a value is missing |
| `obj?.prop` | Safely accesses when `obj` is nullish | Optional/missing data |

## Interview takeaways

- Conditions use truthy/falsy conversion, not only literal Booleans.
- `if/else` is a statement; a ternary is an expression that produces a value.
- `&&` and `||` short-circuit and return operand values.
- `||` considers `0`, `false`, and `""` missing; `??` only considers `null` and `undefined` missing.
- Optional chaining (`?.`) prevents property-access errors when a value is `null` or `undefined`; it doesn't protect against every possible error.
- Avoid deeply nested ternaries; readability matters.
