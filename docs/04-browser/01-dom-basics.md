# DOM Basics

The Document Object Model represents an HTML document as a tree of objects.

## Selecting elements

```js
const title = document.querySelector("h1");
const buttons = document.querySelectorAll("button");
const element = document.getElementById("app");
```

## Reading and changing content

```js
title.textContent = "Welcome";
title.innerHTML = "<strong>Welcome</strong>";
```

Prefer `textContent` when inserting plain text.

## Changing attributes and styles

```js
title.setAttribute("data-page", "home");
title.classList.add("active");
title.style.color = "purple";
```

## Creating and removing elements

```js
const item = document.createElement("li");
item.textContent = "Learn JavaScript";

document.querySelector("ul").append(item);
item.remove();
```
