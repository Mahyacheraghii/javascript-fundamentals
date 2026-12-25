# Fetch and HTTP

`fetch()` makes network requests and returns a Promise.

```js
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const users = await response.json();
```

## Sending JSON

```js
await fetch("/api/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "Mahya" }),
});
```

## HTTP basics

- `GET`: retrieve data
- `POST`: create data
- `PUT`: replace data
- `PATCH`: update part of a resource
- `DELETE`: remove data

Common status groups are `2xx` success, `4xx` client error, and `5xx` server error.
