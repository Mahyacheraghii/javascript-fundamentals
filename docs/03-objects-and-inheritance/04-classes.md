# Classes

Classes are a modern syntax for creating constructor functions and inheritance chains.

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

const person = new Person("Mahya");
```

## Inheritance

```js
class Student extends Person {
  constructor(name, course) {
    super(name);
    this.course = course;
  }

  study() {
    return `${this.name} is studying ${this.course}`;
  }
}
```

Derived constructors must call `super()` before using `this`. Use `super.method()` to call a method from the parent class.
