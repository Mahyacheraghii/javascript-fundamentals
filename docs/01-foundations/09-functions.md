# JavaScript Functions

## 1. Function Declaration (Function Statement)

```js
function a() {
  console.log("Hello");
}
```

- A function declared using the `function` keyword followed by a name.
- **Hoisting:** Function declarations are fully hoisted, so you can invoke them before their declaration.

```js
a(); // Works

function a() {
  console.log("Hello");
}
```

## 2. Function Expression

```js
var b = function () {
  console.log("Hello");
};
```

- A function assigned to a variable.
- **Hoisting:** The variable declaration is hoisted, but its initial value is `undefined`.
- Calling it before the assignment results in a `TypeError` because `b` is not yet a function.

## 3. Anonymous Function

A function without a name.

```js
function() {
    console.log("Hello");
}
```

- This is invalid as a standalone function declaration.
- Anonymous functions can be used as values, such as in function expressions or callbacks.

## 4. Named Function Expression

A function expression with a name.

```js
var b = function x() {
  console.log(x);
};
```

- `b()` works because the function is assigned to `b`.
- `x` is only accessible inside the function itself.
- Trying to call `x()` from outside results in a `ReferenceError` because `x` is not defined in the outer scope.

## 5. Parameters & Arguments

**Parameters:** Variables listed in a function definition. They are local to the function.

```js
var b = function (parameter) {
  console.log(parameter);
};
```

**Arguments:** Actual values passed when invoking a function.

```js
b("Hello");
```

- Parameters receive the values passed through arguments.

## 6. First-Class Functions

JavaScript treats functions as **first-class citizens**. This means functions can be used as values.

They can be:

- Assigned to variables.
- Passed as arguments to other functions.
- Returned from other functions.

**Passing a function as an argument:**

```js
var b = function (param1) {
  console.log(param1);
};

b(function () {});
```

Or:

```js
function a() {}

b(a);
```

**Returning a function from another function:**

```js
var b = function (param1) {
  return function xyz() {
    console.log("Hello");
  };
};
```

### Higher-Order Functions

**Note:** A higher-order function is a function that takes another function as an argument or returns another function.

- `map`: applies a transformation to each element in an array.

```js
const example = users.map((user) => `${user.firstname} ${user.lastname}`);
```

- `filter`: keeps only the elements that match a condition.

```js
const output = arr.filter((x) => x.age < 30).map((x) => x.firstname);
```

- `reduce`: reduces an array to a single value such as a sum, max, average, or object count.

```js
const total = arr.reduce((acc, current) => acc + current, 0);

const maxValue = arr.reduce((max, curr) => {
  if (curr > max) {
    max = curr;
  }
  return max;
}, 0);

const ageCount = arr.reduce((acc, curr) => {
  if (acc[curr.age]) {
    acc[curr.age] = ++acc[curr.age];
  } else {
    acc[curr.age] = 1;
  }
  return acc;
}, {});
```

## 7. Arrow Functions

A shorter syntax for writing function expressions.

```js
const add = (a, b) => {
  return a + b;
};
```

For a single expression, you can omit the curly braces and `return`:

```js
const add = (a, b) => a + b;
```

- Arrow functions do not have their own `this`; they inherit it from their surrounding lexical scope.
- They cannot be used as constructor functions with `new`.

## 8. Constructor Functions

Regular JavaScript functions used with `new` to create and initialize multiple objects with the same structure.

```js
function User(name, age) {
  this.name = name;
  this.age = age;
}

var user1 = new User("Mahya", 23);
var user2 = new User("Sara", 25);
```

**Remember:** `new` creates a new object, sets its prototype to `User.prototype`, and makes `this` refer to that object.

By convention, constructor function names start with a capital letter.

### ES6 Classes

JavaScript introduced `class` syntax as a cleaner way to create objects:

```js
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const user1 = new User("Mahya", 23);
```

Classes are built on JavaScript's prototype-based object system.
