# Forms and Validation

## Reading form values

```js
const form = document.querySelector("form");
const nameInput = document.querySelector("#name");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(nameInput.value);
});
```

## HTML validation

```html
<input type="email" required />
<input type="number" min="1" max="100" />
```

Check native validity in JavaScript:

```js
if (!nameInput.checkValidity()) {
  console.log(nameInput.validationMessage);
}
```

Client-side validation improves feedback but must not replace server-side validation.
