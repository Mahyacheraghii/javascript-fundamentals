# Modules and Imports

JavaScript modules let you split code into reusable files.

## Named exports

```js
// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14;
```

```js
import { add, PI } from "./math.js";
```

## Default export

```js
// user.js
export default function createUser(name) {
  return { name };
}
```

```js
import createUser from "./user.js";
```

Only one default export is allowed per module.
