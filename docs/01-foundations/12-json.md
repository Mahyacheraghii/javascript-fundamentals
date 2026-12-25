# JSON

JSON represents structured data with objects and arrays.

```json
{
  "name": "Mahya",
  "skills": ["JavaScript", "HTML", "CSS"]
}
```

## Convert JavaScript to JSON

```js
const json = JSON.stringify({ name: "Mahya", age: 25 });
```

## Convert JSON to JavaScript

```js
const user = JSON.parse(json);
```

`JSON.stringify()` serializes data. `JSON.parse()` parses JSON text. Neither parses or serializes functions or methods.
