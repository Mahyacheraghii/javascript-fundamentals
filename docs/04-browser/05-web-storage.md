# Web Storage API

The **Web Storage API** allows us to store data in the browser as **key-value pairs**. Both keys and values are stored as strings.

Accessing data stored in the browser is generally faster than fetching the same data from a server because we don't need to make a network request.

Web Storage provides two mechanisms:

- `sessionStorage`
- `localStorage`

## 1. Same-Origin Policy

Web storage is isolated based on the **origin** of the website.

An origin consists of three parts:

- **Protocol** (e.g. `https`)
- **Host** (e.g. `example.com`)
- **Port** (e.g. `443`)

<text color="success" weight="medium">Origin = Protocol + Host + Port</text>

Websites can only access their own storage, which means a website cannot directly access the web storage of another origin.

For example:

| URL                         | Origin                      |
| --------------------------- | --------------------------- |
| `https://example.com`       | `https://example.com:443`   |
| `https://example.com/about` | Same origin                 |
| `http://example.com`        | Different origin (protocol) |
| `https://api.example.com`   | Different origin (host)     |
| `https://example.com:8080`  | Different origin (port)     |

## 2. Session Storage

`sessionStorage` stores data for a particular origin within a particular browser tab's session.

- Data is kept as long as the tab's session is active.
- Closing the tab ends the session and its storage is cleared.
- Data is not sent to the server with HTTP requests, unlike cookies.
- It is separated by origin and browser tab.
- It typically has a storage limit of around 5 MB, although the exact limit depends on the browser.

### Methods

```js
sessionStorage.setItem("theme", "dark"); // Store data

sessionStorage.getItem("theme"); // Retrieve data

sessionStorage.removeItem("theme"); // Delete an item

sessionStorage.clear(); // Delete all items
```

## 3. Local Storage

`localStorage` is a browser API available through the `window` object. It allows us to store data in the browser that persists across browser sessions.

- Data doesn't get deleted when the tab or browser is closed.
- It is separated by origin.
- It has a larger storage capacity than cookies (typically around 5 MB or more, depending on the browser).
- Data is not automatically sent to the server with HTTP requests.

### Methods

```js
localStorage.setItem("theme", "dark"); // Store data

localStorage.getItem("theme"); // Retrieve data

localStorage.removeItem("theme"); // Delete an item

localStorage.clear(); // Delete all items
```

### Storing objects

Web Storage only stores strings. If we want to store an object, we need to convert it into a string using `JSON.stringify()`.

When retrieving it, we can convert it back into a JavaScript object using `JSON.parse()`.

```js
const userObject = {
  name: "Mahya",
  age: 23,
};

// Store the object
localStorage.setItem("user", JSON.stringify(userObject));

// Retrieve the object
const user = JSON.parse(localStorage.getItem("user"));
```

- `JSON.stringify()` converts a JavaScript value into a JSON string.
- `JSON.parse()` converts a JSON string back into a JavaScript value.

### Creating reusable functions

Instead of writing the same code every time, we can create reusable functions to store and retrieve data.

```js
function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getData(key) {
  return JSON.parse(localStorage.getItem(key));
}

setData("user", { name: "Mahya", age: 23 });

const user = getData("user");
```

This way, we can use the same functions to store and retrieve different types of data (as long as they can be JSON-serialized).

## 4. Cookies

Cookies are small pieces of data stored in the browser and associated with a website.

Unlike Web Storage, cookies can be automatically sent to the server with HTTP requests, depending on their settings.

- Cookies are commonly used for authentication, session management and tracking.
- Each cookie has expiration settings (it can be a session cookie or a persistent cookie).
- Cookies have a much smaller storage capacity, usually around 4 KB per cookie.
- Cookies can have attributes such as `Expires`, `Max-Age`, `Path`, `Domain`, `Secure`, `HttpOnly`, and `SameSite`.

### Creating a cookie

```js
document.cookie = "theme=dark; max-age=3600; path=/";
```

This creates a cookie named `theme` with the value `dark`, which expires after 3600 seconds (1 hour).

- `max-age=3600` sets the cookie's lifetime to one hour.
- `path=/` makes the cookie available throughout the website's paths.

### Reading cookies

```js
console.log(document.cookie);
```

This returns the cookies accessible to JavaScript for the current document as a string.

### Deleting a cookie

To delete a cookie, we can set its expiration date in the past or set its `max-age` to zero.

```js
document.cookie = "theme=; max-age=0; path=/";
```

### Important difference

Cookies with the `HttpOnly` attribute cannot be accessed through JavaScript (`document.cookie`), but the browser can still send them to the server.

## When should we use each one?

- **`sessionStorage`**: Use it when data should only exist during a particular tab session. For example, storing temporary form data during a multi-step form, or keeping a temporary filter selection while the user navigates through a process.

- **`localStorage`**: Use it when we want the browser to remember data even after the user closes the browser. For example, saving the user's theme preference (dark/light mode), language preference, or remembering dismissed pop-ups.

- **`cookies`**: Use them when data needs to be sent to the server along with HTTP requests. For example, storing a session ID or authentication token (typically in a secure, `HttpOnly` cookie) so the server can identify the user across requests.

<text weight="medium">Note:</text> Web Storage is suitable for storing non-sensitive client-side data. It shouldn't be used to store sensitive information such as passwords or access tokens when safer alternatives are available. Cookies with `HttpOnly`, `Secure`, and appropriate `SameSite` settings are often used for authentication-related data.

## Access Tokens & Refresh Tokens (Remember Me Option when logging in)

Authentication systems often use two types of tokens to manage user sessions:

- **Access token:** A short-lived token used to access protected resources (APIs). The client sends it with requests to the server, usually through the `Authorization` header.
- **Refresh token:** A longer-lived token used to obtain a new access token when the current access token expires, without requiring the user to log in again.

#### How does "Remember me" work?

1. The user logs in and checks **Remember me**.
2. The server issues an access token (short-lived) and a refresh token (longer-lived).
3. The access token is used to access protected APIs.
4. When the access token expires, the client sends the refresh token to the authentication server to obtain a new access token.
5. The user can continue using the application without logging in again, as long as the refresh token remains valid.

#### Example

- Access token expires after 10 minutes.
- Refresh token expires after 30 days.

After 10 minutes, the access token expires, but the user doesn't necessarily need to log in again. The refresh token can be used to obtain a new access token. This process can continue until the refresh token expires, is revoked, or the session is otherwise invalidated.

#### Where are they stored?

A common approach in browser applications is:

- **Access token:** Stored in memory (e.g., a JavaScript variable).
- **Refresh token:** Stored in a secure, `HttpOnly`, `Secure` cookie.

This helps protect the refresh token from being directly accessed by JavaScript, reducing the risk of token theft through XSS.

<text weight="medium">Remember:</text> Access tokens are used to access resources, while refresh tokens are used to obtain new access tokens. The "Remember me" feature usually relies on a longer-lived session mechanism, often a refresh token.
