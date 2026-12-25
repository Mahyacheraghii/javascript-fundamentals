# Variables, Data Types, and Operators

## Variables

Use `const` by default. Use `let` when a variable must be reassigned. Avoid `var` in modern JavaScript.

```js
const name = "Mahya";
let score = 10;
score += 5;
```

## Primitive data types

The common primitive types are `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, and `symbol`.

```js
const text = "Hello";
const count = 3;
const isReady = true;
const missing = undefined;
const empty = null;
```

Primitive values are copied by value. Objects, arrays, and functions are reference values and are copied by reference.

## Operators

```js
10 + 5;
10 - 5;
10 * 5;
10 / 5;
10 % 3;
10 ** 2;
```

Comparison operators include `===`, `!==`, `>`, `<`, `>=`, and `<=`. Prefer strict equality.

```js
3 === "3"; // false
3 == "3";  // true, avoid implicit coercion
```
