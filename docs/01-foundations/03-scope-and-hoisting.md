# 1. `this` and `window`

- **Window** is the global object in browser environments.
- Every JavaScript environment has a global object. In browsers, it's called `window`; in Node.js, it's `global`.
- `globalThis` provides a standard way to access the global object across environments.
- In a browser's classic script, global-level `this` refers to `window`.
- Global variables declared with `var` and global function declarations are attached to `window`. `let` and `const` are not.

# 2. Scope

**Scope** determines where variables and functions can be accessed.

JavaScript has three main types of scope:

- **Global Scope:** Accessible throughout the program.
- **Function Scope:** Variables declared with `var` inside a function are accessible throughout that function.
- **Block Scope:** Variables declared with `let` and `const` are accessible only inside their block `{}`.

# 3. Lexical Environment

A **Lexical Environment** consists of:

- **Environment Record:** Stores variable and function bindings.
- **Outer Lexical Environment Reference:** Points to the parent environment, creating the **Scope Chain**.

JavaScript uses the scope chain to look for variables. It first checks the current environment, then moves outward to its parent until it finds the variable or reaches the global environment.

# 4. `var`, `let`, `const` & Hoisting

All three declarations are hoisted, but they behave differently.

| Declaration | Scope             | Initial state |
| ----------- | ----------------- | ------------- |
| `var`       | Function / Global | `undefined`   |
| `let`       | Block             | Uninitialized |
| `const`     | Block             | Uninitialized |

### Comparison: `var` vs `let` vs `const`

| Feature                                   | `var`             | `let`         | `const`       |
| ----------------------------------------- | ----------------- | ------------- | ------------- |
| Scope                                     | Function / Global | Block         | Block         |
| Hoisted                                   | Yes               | Yes           | Yes           |
| Initial value                             | `undefined`       | Uninitialized | Uninitialized |
| TDZ                                       | No                | Yes           | Yes           |
| Redeclaration                             | Yes               | No            | No            |
| Reassignment                              | Yes               | Yes           | No            |
| Must be initialized at declaration        | No                | No            | Yes           |
| Added to `window` (global classic script) | Yes               | No            | No            |

**Important:** `const` prevents reassignment, not mutation.

```js
const user = { name: "Mahya" };

user.name = "Sara"; // Allowed
user = {}; // TypeError
```

### Temporal Dead Zone (TDZ)

The **TDZ** is the period between entering a scope and the initialization of a `let` or `const` variable.

During this period, the variable exists but cannot be accessed.

```js
console.log(a); // ReferenceError
let a = 10;
```

- `let` and `const` are hoisted but remain uninitialized until their declaration is evaluated.
- Accessing them inside the TDZ results in a `ReferenceError`.

### Redeclaration & Reassignment

- `var` can be redeclared in the same scope.
- `let` and `const` cannot be redeclared in the same scope (`SyntaxError`).
- `let` can be reassigned.
- `const` cannot be reassigned (`TypeError`).
- A `const` declaration must have an initial value.

```js
var a = 10;
var a = 20; // Allowed

let b = 10;
let b = 20; // SyntaxError

const c = 10;
c = 20; // TypeError
```

# 5. Global, Script & Block Scope

In a browser's classic script:

- `var` declarations at the top level belong to the global scope and are added to `window`.
- `let` and `const` declarations at the top level belong to the global lexical scope, not `window`.
- `let` and `const` inside `{}` belong to that block's scope.

In JavaScript modules, top-level declarations belong to the module scope.

# 6. Shadowing

**Shadowing** happens when a variable declared in an inner scope has the same name as a variable in an outer scope.

### Case 1: `var` inside a block

```js
var a = 100;

{
  var a = 10;
  console.log(a); // 10
}

console.log(a); // 10
```

Both variables refer to the same binding because `var` is not block-scoped.

### Case 2: `let` inside a block

```js
let a = 100;

{
  let a = 10;
  console.log(a); // 10
}

console.log(a); // 100
```

The inner `let` shadows the outer `let` because they belong to different block scopes.

### Case 3: `let` cannot be shadowed by `var` in the same scope

```js
let a = 10;

{
  var a = 100; // SyntaxError
}
```

Why? Because `var` is not block-scoped. Its declaration belongs to the surrounding scope and conflicts with the existing `let` binding.

### Case 4: `var` can be shadowed by `let`

```js
var a = 10;

{
  let a = 100;
  console.log(a); // 100
}

console.log(a); // 10
```

This works because `var` and `let` belong to different scopes.

### Case 5: `var` inside a function

```js
let a = 10;

function x() {
  var a = 20;
  console.log(a); // 20
}

x();
console.log(a); // 10
```

This works because `var` is function-scoped, so the inner variable does not conflict with the outer `let`.

---

### Key Takeaways

- `var` → Function-scoped.
- `let` and `const` → Block-scoped.
- All three are hoisted, but `let` and `const` have a TDZ.
- Shadowing allows an inner scope to declare a variable with the same name as an outer variable.
- `var` inside a block does not create a new scope.
- `let` and `const` at the top level of a classic browser script do not become `window` properties.
