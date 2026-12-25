# `this` in JavaScript

`this` is a special keyword that refers to a value determined by **how a function is called**, not necessarily where the function is defined.

In JavaScript, `this` doesn't always refer to the object that contains the function. Its value depends on the execution context and, most importantly, the way the function is invoked.

## 1. `this` in the global space

In the global execution context, `this` refers to the global object.

In browsers, the global object is `window` (also accessible through `globalThis`).

```js
console.log(this); // window (in browser global script)
```

<aside>
In browser ES modules, top-level `this` is undefined, unlike in a classic script.
</aside>

## 2. `this` inside a function

When a regular function is called on its own, the value of `this` depends on whether we're in strict mode or non-strict mode.

### Non-strict mode

In non-strict mode, if `this` is `undefined` or `null`, **this substitution** replaces it with the global object.

```js
function x() {
  console.log(this);
}

x(); // window
```

Although `this` would otherwise be `undefined` in this function call, this substitution replaces it with the global object (`window` in browsers).

### Strict mode

In strict mode, this substitution doesn't happen. Therefore, `this` remains `undefined` when a regular function is called without an object as its receiver.

```js
"use strict";

function x() {
  console.log(this);
}

x(); // undefined
window.x(); // window
```

Notice that `window.x()` is different from `x()`. In `window.x()`, the function is called as a method of `window`, so `this` refers to `window`, even in strict mode.

```js
function x() {
  console.log(this);
}

x(); // window (non-strict mode)
window.x(); // window
```

## 3. `this` inside an object method

A method is a function stored as a property of an object.

When a regular function is called as a method of an object, `this` refers to the object that is used to call that method.

```js
const obj = {
  a: 10,

  x: function () {
    console.log(this);
    console.log(this.a);
  },
};

obj.x();
// this refers to obj
// 10
```

Here, `obj.x()` means that the function is called through `obj`, so `this` refers to `obj`.

<text weight="medium">Remember: `this` is determined by the call site.</text>

```js
const obj = {
  name: "Mahya",

  x: function () {
    console.log(this.name);
  },
};

obj.x(); // Mahya

const anotherFunction = obj.x;

anotherFunction(); // undefined (strict mode)
// window (non-strict mode)
```

Even though the function was originally inside `obj`, assigning it to another variable and calling it independently changes the value of `this`.

## 4. Sharing methods: Call, Apply & Bind

We can reuse a method from one object with another object. `call()`, `apply()`, and `bind()` allow us to explicitly set the value of `this` for a regular function.

### Call()

`call()` invokes a function immediately and allows us to specify what `this` refers to.

```js
const student = {
  name: "Mahya",

  printName: function () {
    console.log(this.name);
  },
};

const student2 = {
  name: "Mona",
};

student.printName.call(student2);
// Mona
```

Here, we're borrowing `printName` from `student` and calling it with `student2` as the value of `this`.

The first argument passed to `call()` is the object that `this` refers to. The function is invoked immediately.

#### Passing additional arguments

We can also pass additional arguments after the first argument, which sets `this`.

```js
const student = {
  name: "Mahya",
};

const student2 = {
  name: "Mona",
};

function printInfo(city, country) {
  console.log(this.name + " from " + city + ", " + country);
}

printInfo.call(student2, "Tehran", "Iran");
// Mona from Tehran, Iran
```

- The first argument (`student2`) determines the value of `this`.
- The remaining arguments are passed to the function normally.

### Apply()

`apply()` works almost exactly like `call()`. The only difference is how we pass the additional arguments.

- `call()` accepts arguments individually.
- `apply()` accepts additional arguments as an array (or array-like object).

```js
printInfo.call(student2, "Tehran", "Iran");

printInfo.apply(student2, ["Tehran", "Iran"]);
```

Both produce the same result.

The first argument still determines the value of `this`. The second argument is an array containing the remaining arguments.

### Bind()

Unlike `call()` and `apply()`, `bind()` doesn't invoke the function immediately.

Instead, it returns a new function with `this` bound to the specified object. We can call that function later.

```js
const printInfoForMona = printInfo.bind(student2, "Tehran", "Iran");

printInfoForMona();
// Mona from Tehran, Iran
```

- `bind()` returns a new function.
- It binds `this` to the specified object.
- We can invoke the returned function whenever we want.
- We can also preset arguments when binding.

### Quick comparison

| Method    | Sets `this` | Invokes immediately | How arguments are passed     |
| --------- | ----------- | ------------------- | ---------------------------- |
| `call()`  | Yes         | Yes                 | Individually                 |
| `apply()` | Yes         | Yes                 | As an array                  |
| `bind()`  | Yes         | No                  | Individually (can be preset) |

<text weight="medium">Note:</text> `call()`, `apply()`, and `bind()` don't change the original object or move the method into another object. They control what `this` refers to when the function executes (or when a bound function is created).

## 5. `this` inside an arrow function

Arrow functions **don't have their own `this` binding**. They inherit the value of `this` from their enclosing lexical environment.

This means `this` inside an arrow function isn't determined by how the arrow function is called.

### Arrow function directly inside an object

```js
const obj = {
  name: "Mahya",

  x: () => {
    console.log(this.name);
  },
};

obj.x(); // undefined (in a browser global script)
```

Here, the arrow function doesn't have its own `this`. It inherits `this` from the surrounding scope where it was created.

The surrounding scope is the global scope, not the object itself. Therefore, `this` doesn't refer to `obj`.

### Arrow function inside a regular method

```js
const obj = {
  name: "Mahya",

  x: function () {
    const y = () => {
      console.log(this.name);
    };

    y();
  },
};

obj.x(); // Mahya
```

Here, the arrow function `y` inherits `this` from the surrounding regular function `x`.

Since `x` was called as a method of `obj`, `this` inside `x` refers to `obj`. Therefore, the arrow function also uses that same `this`.

### Can we use call, apply or bind with arrow functions?

We can technically call these methods on arrow functions, but they **cannot change the arrow function's `this`** because arrow functions don't have their own `this` binding.

```js
const arrow = () => {
  console.log(this);
};

arrow.call(obj); // still uses its lexical this
arrow.apply(obj); // still uses its lexical this

const newArrow = arrow.bind(obj);
newArrow(); // still uses its lexical this
```

## 6. `this` inside DOM event handlers

When we use a regular function as an HTML event handler, `this` generally refers to the HTML element that received the event.

```html
<button onclick="alert(this)">Click me</button>
```

Here, `this` refers to the button element itself.

With JavaScript event listeners:

```js
const button = document.querySelector("button");

button.addEventListener("click", function () {
  console.log(this); // button element
});
```

But if we use an arrow function:

```js
button.addEventListener("click", () => {
  console.log(this);
});
```

`this` doesn't refer to the button because the arrow function inherits `this` from its surrounding scope.

## 7. `this` inside classes and constructors

### Constructor

A constructor is a special method used to create and initialize objects when we create an instance of a class.

When a class constructor is called using `new`, `this` refers to the newly created instance.

```js
class Student {
  constructor(name) {
    this.name = name;
  }
}

const student1 = new Student("Mahya");

console.log(student1.name); // Mahya
```

When `new Student("Mahya")` is executed:

1. A new object is created.
2. `this` inside the constructor refers to that new object.
3. The properties are assigned to the new object.
4. The new object is returned automatically.

### `this` inside class methods

Inside a regular instance method, `this` refers to the instance that called the method.

```js
class Student {
  constructor(name) {
    this.name = name;
  }

  printName() {
    console.log(this.name);
  }
}

const student1 = new Student("Mahya");
const student2 = new Student("Mona");

student1.printName(); // Mahya
student2.printName(); // Mona
```

Each instance has its own `name`, and `this` refers to the instance through which the method is called.

### `this` inside static methods

Static methods belong to the class itself, rather than its instances.

```js
class Student {
  static school = "IUST";

  static printSchool() {
    console.log(this.school);
  }
}

Student.printSchool(); // IUST
```

Here, `this` refers to the class itself (`Student`) because the static method is called through the class.
