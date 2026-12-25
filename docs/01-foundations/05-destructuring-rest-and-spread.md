# Destructuring, Rest, and Spread

## Array destructuring

```js
const numbers = [10, 20, 30];
const [first, second] = numbers;
```

Skip items with commas:

```js
const [, , third] = numbers;
```

## Object destructuring

```js
const user = { name: "Mahya", age: 25 };
const { name, age } = user;
```

## Rest

Rest collects remaining items or properties.

```js
const [head, ...tail] = [1, 2, 3];
const { name, ...other } = { name: "Mahya", age: 25 };
```

## Spread

Spread expands an iterable or object.

```js
const moreNumbers = [...numbers, 40];
const updatedUser = { ...user, age: 26 };
const result = Math.max(...moreNumbers);
```

Rest collects values; spread expands values.
