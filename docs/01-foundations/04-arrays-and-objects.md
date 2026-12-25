# Arrays & Objects

## 1. Array Destructuring

**Destructuring** is a syntax for unpacking values from an array (or properties from an object) into separate variables. It lets us access values without repeatedly using indexes.

```js
const colors = ["red", "green", "blue"];

const [first, second, third] = colors;

console.log(first); // "red"
console.log(second); // "green"
console.log(third); // "blue"
```

The positions matter: the first variable gets the first element, the second variable gets the second element, and so on. The variable names are up to us.

### Skip elements

Use an extra comma to skip a position:

```js
const numbers = [10, 20, 30];
const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30
```

### Default values

If an array position is `undefined` (for example, because the array is too short), we can provide a default value:

```js
const [name = "Guest"] = [];
console.log(name); // "Guest"

const [count = 0] = [undefined];
console.log(count); // 0
```

Defaults are used when the value is `undefined`, not when it is `null`.

### Swap variables

Destructuring makes swapping two variables convenient:

```js
let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a); // 2
console.log(b); // 1
```

---

## 2. Object Destructuring

Object destructuring extracts properties from an object into variables.

```js
const user = {
  name: "Mahya",
  age: 23,
  city: "Tehran",
};

const { name, age } = user;

console.log(name); // "Mahya"
console.log(age); // 23
```

Unlike array destructuring, **the property names matter**, not the position. `name` gets the object's `name` property, and `age` gets its `age` property.

This is roughly equivalent to:

```js
const name = user.name;
const age = user.age;
```

### Rename a variable

We can give a property a different variable name using `property: variableName`:

```js
const user = { name: "Mahya", age: 23 };

const { name: userName } = user;

console.log(userName); // "Mahya"
// console.log(name) would not refer to a variable created by this destructuring.
```

`name: userName` means: read the `name` property, and store its value in a variable called `userName`.

### Default values

```js
const user = { name: "Mahya" };

const { age = 18 } = user;
console.log(age); // 18
```

The default is used if the property is missing or its value is `undefined`. A `null` value does not trigger the default.

### Nested destructuring

We can destructure properties inside nested objects too:

```js
const user = {
  name: "Mahya",
  address: {
    city: "Tehran",
    country: "Iran",
  },
};

const {
  address: { city },
} = user;
console.log(city); // "Tehran"
```

Here, `address: { city }` extracts `city` from the nested `address` object. This pattern creates the variable `city`; it does **not** create a variable called `address`.

If we want both variables:

```js
const {
  address,
  address: { city },
} = user;
console.log(address); // { city: "Tehran", country: "Iran" }
console.log(city); // "Tehran"
```

---

## 3. Rest Operator (`...`)

The **rest syntax** collects multiple remaining values or properties into a new array or object. It is called _rest_ because it gathers the rest of the items that have not been extracted.

### Rest in arrays

```js
const numbers = [1, 2, 3, 4, 5];

const [first, second, ...rest] = numbers;

console.log(first); // 1
console.log(second); // 2
console.log(rest); // [3, 4, 5]
```

`...rest` collects all remaining array elements into a new array. In a destructuring pattern, rest must be the last element.

### Rest in objects

```js
const user = {
  name: "Mahya",
  age: 23,
  city: "Tehran",
};

const { name, ...rest } = user;

console.log(name); // "Mahya"
console.log(rest); // { age: 23, city: "Tehran" }
```

Rest collects the properties that were not destructured into a new object. In an object destructuring pattern, rest must also be last.

### Rest in function parameters

Rest parameters allow a function to accept any number of arguments and collect them into an array.

```js
function sum(...numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(10, 20, 30)); // 60
```

Here, `...numbers` collects all arguments passed to `sum` into an array named `numbers`. This is rest syntax, not the `arguments` object.

---

## 4. Spread Operator (`...`)

The **spread syntax** expands an iterable (such as an array or string) into individual elements, or expands an object's enumerable properties into another object. It looks the same as rest (`...`), but its purpose is different: **spread expands; rest collects**.

### Spread in arrays

```js
const first = [1, 2, 3];
const second = [4, 5];

const combined = [...first, ...second];
console.log(combined); // [1, 2, 3, 4, 5]
```

Spread expands the elements of each array into the new array.

### Copy an array

```js
const original = [1, 2, 3];
const copy = [...original];

copy.push(4);

console.log(original); // [1, 2, 3]
console.log(copy); // [1, 2, 3, 4]
```

Spread creates a **shallow copy**. The new array is a different array, but if it contains nested objects or arrays, those nested values are still shared references.

### Spread in objects

```js
const user = { name: "Mahya", age: 23 };
const updatedUser = { ...user, city: "Tehran" };

console.log(updatedUser); // { name: "Mahya", age: 23, city: "Tehran" }
```

Spread copies enumerable own properties from the source object into the new object. It is commonly used to copy or update objects without changing the original.

### Overriding properties

If the same property appears more than once, the later value wins:

```js
const user = { name: "Mahya", age: 23 };
const updatedUser = { ...user, age: 24 };

console.log(updatedUser); // { name: "Mahya", age: 24 }
```

Order matters:

```js
const defaults = { theme: "light", notifications: true };
const settings = { theme: "dark" };

const result = { ...defaults, ...settings };
console.log(result); // { theme: "dark", notifications: true }
```

Since `settings` is spread after `defaults`, its `theme` value overrides the earlier one.

### Spread in function calls

```js
const numbers = [5, 10, 15];

console.log(Math.max(...numbers)); // 15
```

Spread passes the array's elements as individual function arguments. This is different from passing the array itself (`Math.max(numbers)` would not work as intended).

---

## 5. Rest vs. Spread

The syntax is the same (`...`), but context determines whether it is rest or spread.

| Rest                                             | Spread                                           |
| ------------------------------------------------ | ------------------------------------------------ |
| Collects remaining items into an array or object | Expands items/properties                         |
| Used in destructuring and function parameters    | Used in array/object literals and function calls |
| `const [first, ...rest] = arr`                   | `const combined = [...arr, 4]`                   |
| `function fn(...args) {}`                        | `fn(...arr)`                                     |
| `const {a, ...rest} = obj`                       | `const newObj = {...obj}`                        |

**Quick way to remember:**

- Rest: gather the remaining values.
- Spread: spread out existing values.

---

## 6. Common use cases in React

These patterns are particularly common in React code, where we often work with arrays and objects and avoid directly mutating state.

### Updating an object

```js
const user = { name: "Mahya", age: 23 };
const updatedUser = { ...user, age: 24 };
```

### Adding an item to an array

```js
const todos = ["Study JS", "Read"];
const updatedTodos = [...todos, "Practice React"];
```

### Extracting props

```js
function Profile({ name, age }) {
  return (
    <p>
      {name} is {age} years old.
    </p>
  );
}
```

The function parameter destructures properties from the props object. This is equivalent to receiving `props` and accessing `props.name` and `props.age`.

---

## 7. Key points to remember

- Array destructuring is based on **position**.
- Object destructuring is based on **property names**.
- Destructuring reads values; by itself, it does not remove them from the original array or object.
- Rest (`...`) collects remaining items/properties.
- Spread (`...`) expands items/properties into a new context.
- Array and object spread make **shallow copies**, not deep copies.
- When spreading objects, properties appearing later override earlier properties with the same key.
