# Array Methods in JavaScript

Four of the most useful JavaScript array methods are `map()`, `filter()`, `reduce()`, and `sort()`. They help you transform, select, combine, and order data without writing a loop manually every time.

---

## 1. `map()`

### What does it do?

`map()` iterates over an array and calls a callback function for each element. It uses the value returned by the callback to build and **return a new array**.

- It keeps the number of elements the same (for ordinary dense arrays).
- It does **not** modify the original array.
- The returned array contains whatever the callback returns for each element.

### Syntax

```js
const newArray = array.map((element, index, array) => {
  return /* a value */;
});
```

The callback parameters are optional:

- `element`: the current item.
- `index`: the current item's index.
- `array`: the original array being processed.

### Example: double every number

```js
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((number) => number * 2);

console.log(doubled); // [2, 4, 6, 8]
console.log(numbers); // [1, 2, 3, 4]
```

For each item, the callback returns `number * 2`. `map()` collects those return values into a new array.

### Example: transform objects

```js
const users = [
  { id: 1, name: "Mahya" },
  { id: 2, name: "Ali" },
];

const names = users.map((user) => user.name);

console.log(names); // ["Mahya", "Ali"]
```

### Common mistake: forgetting to return

```js
const numbers = [1, 2, 3];

const result = numbers.map((number) => {
  number * 2; // no return
});

console.log(result); // [undefined, undefined, undefined]
```

When you use curly braces in an arrow function body, you need an explicit `return`:

```js
const result = numbers.map((number) => {
  return number * 2;
});
```

With a concise arrow body (no curly braces), the expression is returned implicitly:

```js
const result = numbers.map((number) => number * 2);
```

**Use `map()` when:** you want to transform each item and create a new array.

---

## 2. `filter()`

### What does it do?

`filter()` iterates over an array and calls a callback for each element. It creates and returns a new array containing **only the elements for which the callback returns a truthy value**.

- It does not modify the original array.
- The new array can be shorter (or the same length) than the original.
- It keeps the original elements that pass the condition; it does not automatically transform them.

### Syntax

```js
const newArray = array.filter((element, index, array) => {
  return /* a condition */;
});
```

### Example: keep even numbers

```js
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((number) => number % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]
console.log(numbers); // [1, 2, 3, 4, 5, 6]
```

The callback returns `true` for even numbers and `false` for odd ones. `filter()` keeps the elements whose callback result is truthy.

### Example: filter objects

```js
const products = [
  { name: "Keyboard", price: 80 },
  { name: "Mouse", price: 30 },
  { name: "Monitor", price: 250 },
];

const affordableProducts = products.filter((product) => product.price < 100);

console.log(affordableProducts);
// [{ name: "Keyboard", price: 80 }, { name: "Mouse", price: 30 }]
```

**Use `filter()` when:** you want to select a subset of items based on a condition.

---

## 3. `reduce()`

### What does it do?

`reduce()` processes array elements one by one and combines them into **a single accumulated result**. That result doesn't have to be a number: it can be a string, object, array, or another value.

It calls a callback with an accumulator (the result built so far) and the current element.

### Syntax

```js
const result = array.reduce((accumulator, currentValue, index, array) => {
  return /* updated accumulator */;
}, initialValue);
```

- `accumulator` (`acc`): the accumulated result so far.
- `currentValue`: the current element.
- `index` and `array`: optional callback parameters.
- `initialValue`: the starting value of the accumulator (provided after the callback).

### Example: sum numbers

```js
const numbers = [10, 20, 30];

const total = numbers.reduce((acc, number) => {
  return acc + number;
}, 0);

console.log(total); // 60
```

How it works:

| Step  | `acc` (before) | `number` | Returned `acc` |
| ----- | -------------: | -------: | -------------: |
| Start |              0 |        — |              0 |
| 1     |              0 |       10 |             10 |
| 2     |             10 |       20 |             30 |
| 3     |             30 |       30 |             60 |

The `0` is the initial value. On each iteration, the callback returns an updated accumulator, which becomes the accumulator for the next iteration. At the end, `reduce()` returns the final accumulated value.

### Example: total price of a shopping cart

```js
const cart = [
  { name: "Book", price: 12 },
  { name: "Pen", price: 3 },
  { name: "Bag", price: 25 },
];

const totalPrice = cart.reduce((total, item) => {
  return total + item.price;
}, 0);

console.log(totalPrice); // 40
```

### Why provide an initial value?

It's usually best to provide an initial value. In the sum example, `0` makes the accumulator start at zero. Without an initial value, `reduce()` uses the first array element as the accumulator and begins callback execution at the second element; an empty array without an initial value throws a `TypeError`.

**Use `reduce()` when:** you want to build one result from an array, such as a total, grouped data, a lookup object, or another accumulated structure. Don't use it just because you can; `map()` or `filter()` may be clearer for simple transformations or selections.

---

## 4. `sort()`

### What does it do?

`sort()` sorts the elements of an array **in place** (it changes the original array) and returns a reference to that same array.

By default, `sort()` converts values to strings and sorts them by their UTF-16 code units. This can produce unexpected results when sorting numbers.

### Example: default string sorting

```js
const numbers = [1, 100, 25, 3];

numbers.sort();

console.log(numbers); // [1, 100, 25, 3]
```

The default sort compares string representations, so `"100"` comes before `"25"`.

### Sorting numbers ascending

Pass a comparator function:

```js
const numbers = [1, 100, 25, 3];

numbers.sort((a, b) => a - b);

console.log(numbers); // [1, 3, 25, 100]
```

### How does the comparator work?

`sort()` uses the result of `(a, b) => a - b` to decide the relative order of `a` and `b`:

- A result **less than 0** means `a` should come before `b`.
- A result **greater than 0** means `a` should come after `b`.
- A result of **0** means the comparator considers them equal for sorting purposes.

For ascending numerical order, `a - b` gives the comparator that information. For descending order, use `b - a`.

```js
const numbers = [1, 100, 25, 3];

numbers.sort((a, b) => b - a);

console.log(numbers); // [100, 25, 3, 1]
```

### Sorting strings

```js
const names = ["Zoe", "Ali", "Mahya"];

names.sort();

console.log(names); // ["Ali", "Mahya", "Zoe"]
```

For locale-aware string sorting (e.g. language-specific ordering), use `localeCompare()`:

```js
const names = ["Zoe", "Ali", "Mahya"];

names.sort((a, b) => a.localeCompare(b));
```

### Sorting objects by a property

```js
const products = [
  { name: "Keyboard", price: 80 },
  { name: "Mouse", price: 30 },
  { name: "Monitor", price: 250 },
];

products.sort((a, b) => a.price - b.price);

console.log(products);
// Mouse (30), Keyboard (80), Monitor (250)
```

### Avoid mutating the original array

Since `sort()` mutates the array, create a copy first if you need to preserve the original:

```js
const numbers = [3, 1, 2];

const sortedNumbers = [...numbers].sort((a, b) => a - b);

console.log(sortedNumbers); // [1, 2, 3]
console.log(numbers); // [3, 1, 2]
```

In modern JavaScript, `toSorted()` is also a non-mutating alternative:

```js
const sortedNumbers = numbers.toSorted((a, b) => a - b);
```

`toSorted()` returns a new array, leaving the original unchanged. (It may not be supported in older environments.)

**Use `sort()` when:** you want to order items. Remember that it mutates the original array unless you sort a copy or use `toSorted()`.

---

## 5. Quick comparison

| Method     | What it does                       | Returns                          | Mutates original?                   |
| ---------- | ---------------------------------- | -------------------------------- | ----------------------------------- |
| `map()`    | Transforms each item               | A new array                      | No                                  |
| `filter()` | Selects items based on a condition | A new array                      | No                                  |
| `reduce()` | Accumulates items into a result    | One accumulated value (any type) | No, unless your callback mutates it |
| `sort()`   | Sorts items                        | The same array reference         | **Yes**                             |

## 6. Choosing the right method

- **`map()`** → “I want to turn every item into something else.”
- **`filter()`** → “I want to keep only items that meet a condition.”
- **`reduce()`** → “I want to combine items into one result.”
- **`sort()`** → “I want to order the items.”

These methods accept callback functions. The callback's return value matters differently for each method: `map()` uses it as the new element, `filter()` uses its truthiness to decide whether to keep an element, `reduce()` uses it as the next accumulator, and `sort()` uses its numeric sign to determine order.

---

## 7. Interview takeaways

- `map()` and `filter()` return new arrays and don't mutate the original array.
- `map()` is for transformation; `filter()` is for selection.
- `reduce()` can return any type of accumulated result, not just a number.
- Providing an initial value to `reduce()` is generally a good practice.
- `sort()` mutates the array by default.
- The default `sort()` is not numeric; use a comparator such as `(a, b) => a - b`.
- If you need to sort without mutating the original, use `[...array].sort(...)` or `toSorted()` where supported.
