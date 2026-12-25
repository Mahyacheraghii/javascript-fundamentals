# Loops and Iteration

## `for`

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

## `while`

```js
let i = 0;

while (i < 5) {
  console.log(i);
  i++;
}
```

## `for...of`

Use `for...of` to iterate over array values.

```js
for (const number of [10, 20, 30]) {
  console.log(number);
}
```

## `for...in`

Use `for...in` for enumerable object keys.

```js
const user = { name: "Mahya", age: 25 };

for (const key in user) {
  console.log(key, user[key]);
}
```

Prefer `for...of` for arrays and `Object.entries()` when processing object entries.
