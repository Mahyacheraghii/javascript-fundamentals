# JavaScript: Prototype and Inheritance

A practical guide to how JavaScript objects share behaviour, how the prototype chain works, and how inheritance is implemented with constructor functions, `Object.create()`, and ES6 classes.

## Learning map

By the end of these notes, you should be able to:

- Explain what a prototype is and how JavaScript looks up a property or method.
- Distinguish `Person.prototype`, an object's internal `[[Prototype]]`, and the legacy `__proto__` accessor.
- Understand what `new` does and how constructor functions work.
- Explain why class methods are shared through the prototype.
- Build inheritance chains in three common ways.
- Extend classes, override methods, and use `super`.
- Decide when inheritance is useful and when composition is a better choice.

---

## 1. Introduction: JavaScript is prototype-based

JavaScript is a **prototype-based language**. Objects can inherit properties and methods from other objects.

For example, an object may not have a `toString()` method of its own, but you can still call it:

```js
const user = { name: "Mahya" };

user.toString(); // "[object Object]"
```

Why does this work? JavaScript looks for `toString` on `user`. When it cannot find it there, it checks the object's prototype. The method is inherited from `Object.prototype`.

This lookup process is called the **prototype chain**.

A useful mental model:

> An object can have its own properties, and it can also delegate property lookups to another object: its prototype.

JavaScript's `class` syntax gives us a familiar way to write constructor and inheritance code, but the underlying inheritance mechanism is still prototypal.

---

## 2. What exactly is a prototype?

A **prototype is an object that another object can delegate property lookups to**.

```js
const animal = {
  eat() {
    return "Eating...";
  }
};

const dog = Object.create(animal);

dog.bark = function () {
  return "Woof!";
};

console.log(dog.bark()); // "Woof!"  (own method)
console.log(dog.eat());  // "Eating..." (inherited method)
```

Here:

- `dog` is the child object.
- `animal` is the prototype of `dog`.
- `bark` belongs directly to `dog`.
- `eat` belongs to `animal`, but `dog` can use it through the prototype chain.

The prototype does not copy `eat` into `dog`. The method remains on `animal`; `dog` can access it through delegation.

### A simple diagram

```text
dog
├── bark()          (own property)
└── [[Prototype]] ──────> animal
                          └── eat()  (inherited property)
```

---

## 3. `[[Prototype]]`, `__proto__`, and `.prototype` are different

These names are closely related, but they do not mean the same thing.

### 3.1 `[[Prototype]]`

`[[Prototype]]` is the internal link from an object to its prototype. The double square brackets indicate an internal specification-level property. You cannot access it directly with ordinary JavaScript syntax.

Use this standard method to inspect it:

```js
Object.getPrototypeOf(dog) === animal; // true
```

### 3.2 `__proto__`

`__proto__` is a legacy accessor available on many ordinary objects. It lets you read or set an object's `[[Prototype]]`:

```js
console.log(dog.__proto__ === animal); // true
```

Prefer these standard methods in modern code:

```js
Object.getPrototypeOf(dog);       // read the prototype
Object.setPrototypeOf(dog, animal); // change the prototype (usually avoid doing this later)
```

`Object.setPrototypeOf()` can make property access harder for JavaScript engines to optimise. It is generally better to establish the prototype when creating the object, for example with `Object.create()` or `new`.

**Important:** `__proto__` is not the same as a constructor's `.prototype` property.

### 3.3 `Person.prototype`

A regular constructible function has a `.prototype` property. When you call it with `new`, JavaScript uses that object as the new instance's prototype.

```js
function Person() {}

const me = new Person();

Object.getPrototypeOf(me) === Person.prototype; // true
```

So:

- `Person.prototype` is an object used as the prototype for instances created with `new Person()`.
- `me` has an internal `[[Prototype]]` link pointing to `Person.prototype`.
- `me.__proto__` is a legacy way to access that link.

```text
Person (constructor function)
   │
   └── .prototype ──────┐
                        ↓
me ── [[Prototype]] ──> Person.prototype
```

A constructor's `.prototype` property is **not** the prototype of the constructor function itself. Functions are objects too, and a function's own prototype link is part of the function object's chain.

### Quick comparison

| Expression | What it refers to |
|---|---|
| `Person.prototype` | The prototype object used by instances made with `new Person()` |
| `Object.getPrototypeOf(me)` | The actual prototype of `me` |
| `me.__proto__` | Legacy accessor for `me`'s actual prototype |
| `Person.__proto__` | The actual prototype of the `Person` function object |

---

## 4. Objects and prototypal inheritance

Objects can be linked directly, without classes or constructor functions.

```js
const person = {
  introduce() {
    return `Hi, I'm ${this.name}`;
  }
};

const mahya = Object.create(person);
mahya.name = "Mahya";

console.log(mahya.introduce()); // "Hi, I'm Mahya"
```

`Object.create(person)` creates a new object whose prototype is `person`.

Notice that `introduce()` uses `this.name`. When called as `mahya.introduce()`, `this` refers to `mahya`, not to `person`. The method is found on the prototype, but the receiver of the method call is the object before the dot.

### `Object.create(null)`

You can also create an object with no prototype:

```js
const dictionary = Object.create(null);

dictionary.apple = "A fruit";
console.log(dictionary.apple); // "A fruit"
console.log(Object.getPrototypeOf(dictionary)); // null
```

Such an object does not inherit methods such as `toString()` from `Object.prototype`. This can be useful for dictionary-like objects, but ordinary objects or `Map` are usually more convenient.

---

## 5. Properties vs. methods: own data and shared behaviour

A common pattern is:

- Put **instance-specific data** on each instance (`this` inside a constructor).
- Put **shared methods** on the constructor's prototype.

```js
function Person(name, age) {
  // Each instance gets its own values.
  this.name = name;
  this.age = age;
}

// All Person instances share this function.
Person.prototype.talk = function () {
  return `${this.name} is talking`;
};

const me = new Person("Mahya", 23);
const you = new Person("Sara", 25);

console.log(me.name); // "Mahya"
console.log(you.name); // "Sara"
console.log(me.talk()); // "Mahya is talking"
console.log(me.talk === you.talk); // true
```

### Why put methods on the prototype?

Compare this version:

```js
function Person(name) {
  this.name = name;

  this.talk = function () {
    return `${this.name} is talking`;
  };
}

const me = new Person("Mahya");
const you = new Person("Sara");

console.log(me.talk === you.talk); // false
```

The constructor creates a new function every time it runs. With many instances, this means many separate function objects.

With a prototype method, the function is created once and shared by instances that inherit from that prototype.

This is a useful convention, not an absolute rule. An instance-specific function can be appropriate when it needs to close over constructor-local variables or when each instance genuinely needs its own function.

### Check whether a property is own or inherited

```js
me.hasOwnProperty("name"); // true
me.hasOwnProperty("talk"); // false
```

A modern, safer alternative is:

```js
Object.hasOwn(me, "name"); // true
Object.hasOwn(me, "talk"); // false
```

The `in` operator checks both own and inherited properties:

```js
"name" in me; // true
"talk" in me; // true
```

### Property shadowing

If an object has its own property with the same name as an inherited property, the own property is used first. This is called **shadowing**.

```js
const animal = {
  sound: "Unknown sound"
};

const dog = Object.create(animal);

dog.sound = "Woof";

console.log(dog.sound);   // "Woof" (own property)
console.log(animal.sound); // "Unknown sound"
```

The inherited property has not been changed; `dog` now has its own `sound` property.

---

## 6. Constructor functions and the `new` keyword

Before `class` syntax, constructor functions were a common way to create multiple similar objects.

```js
function Person(name) {
  this.name = name;
}

Person.prototype.talk = function () {
  return `${this.name} is talking`;
};

const me = new Person("Mahya");
```

A constructor function is an ordinary function intended to be called with `new`. By convention, its name starts with a capital letter.

### What does `new Person("Mahya")` do?

Conceptually, `new` performs these steps:

1. Creates a new empty object.
2. Sets that new object's internal prototype to `Person.prototype`.
3. Calls `Person` with `this` set to the new object, passing the arguments.
4. Returns the new object, unless the constructor explicitly returns another object.

A simplified mental model:

```js
const newObject = {};
Object.setPrototypeOf(newObject, Person.prototype);
Person.call(newObject, "Mahya");
// The new object is returned (assuming the constructor did not return another object).
```

This is only a teaching model; the real `new` operation has specification details beyond these lines.

### What if you forget `new`?

```js
function Person(name) {
  this.name = name;
}

const me = Person("Mahya"); // No `new`
```

In strict mode, `this` is `undefined` in a plain function call, so assigning `this.name` throws an error. In non-strict scripts, `this` may refer to the global object, which can cause an accidental global property.

Classes avoid this particular mistake: calling a class without `new` throws a `TypeError`.

---

## 7. Classes vs. constructor functions

ES6 introduced the `class` syntax. It makes object creation and inheritance easier to read, while using JavaScript's prototype-based model.

### Constructor function version

```js
function Person(name) {
  this.name = name;
}

Person.prototype.talk = function () {
  return `${this.name} is talking`;
};

const me = new Person("Mahya");
```

### Class version

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  talk() {
    return `${this.name} is talking`;
  }
}

const me = new Person("Mahya");
```

In a class:

- `constructor()` runs when you create an instance with `new`.
- Assignments such as `this.name = name` create own properties on the instance.
- Ordinary methods such as `talk()` are placed on `Person.prototype` and shared by instances.

```js
const me = new Person("Mahya");
const you = new Person("Sara");

console.log(me.talk === you.talk); // true
console.log(Object.hasOwn(me, "name")); // true
console.log(Object.hasOwn(me, "talk")); // false
```

### Important class facts

1. A class must be called with `new`.
2. Class declarations are not usable before their declaration is evaluated (they are in the temporal dead zone).
3. Class bodies run in strict mode.
4. Ordinary class methods are non-enumerable properties of the prototype.
5. A class can have `extends`, getters, setters, static members, and private fields.

Classes are not a separate classical inheritance system. `extends` sets up prototype links.

### Arrow functions and constructors

Arrow functions cannot be used as constructors and do not have their own `.prototype` property:

```js
const Person = (name) => {
  this.name = name;
};

new Person("Mahya"); // TypeError
```

Use a regular function or a class when you need a constructor.

---

## 8. The prototype chain: how JavaScript finds a property

When you access `object.someProperty`, JavaScript follows this general lookup process:

1. Check the object itself.
2. If the property is not found, check its prototype.
3. Continue through each prototype's prototype.
4. Stop when the property is found or the chain reaches `null`.
5. If no property is found, the result is `undefined`.

Example:

```js
const livingThing = {
  breathe() {
    return "Breathing";
  }
};

const animal = Object.create(livingThing);
animal.eat = function () {
  return "Eating";
};

const dog = Object.create(animal);
dog.bark = function () {
  return "Woof";
};

console.log(dog.bark());    // Own: "Woof"
console.log(dog.eat());     // Inherited from animal: "Eating"
console.log(dog.breathe()); // Inherited from livingThing: "Breathing"
console.log(dog.sleep);     // undefined
```

The chain is:

```text
dog
  ↓ [[Prototype]]
animal
  ↓ [[Prototype]]
livingThing
  ↓ [[Prototype]]
Object.prototype
  ↓ [[Prototype]]
null
```

For ordinary objects created with `{}`, the chain normally ends at `Object.prototype`. `Object.prototype` itself has `null` as its prototype.

### Inspecting the chain

```js
Object.getPrototypeOf(dog) === animal; // true
Object.getPrototypeOf(animal) === livingThing; // true
Object.getPrototypeOf(livingThing) === Object.prototype; // true
Object.getPrototypeOf(Object.prototype) === null; // true
```

### A method lookup does not copy the method

```js
Object.hasOwn(dog, "breathe"); // false
"breathe" in dog;              // true
```

`breathe` is still stored on `livingThing`. `dog` can access it because its prototype chain reaches that object.

### `this` in an inherited method

```js
const prototype = {
  introduce() {
    return this.name;
  }
};

const user = Object.create(prototype);
user.name = "Mahya";

user.introduce(); // "Mahya"
```

The method is found on `prototype`, but `this` is determined by how the method is called. In `user.introduce()`, the receiver is `user`.

If you detach the method, its `this` behaviour can change:

```js
const introduce = user.introduce;
introduce(); // undefined in strict mode (or global-object behaviour in non-strict code)
```

---

## 9. `new Person()` vs. `Object.create(Person)` vs. `Object.create(Person.prototype)`

These expressions are **not equivalent**.

Assume:

```js
function Person(name) {
  this.name = name;
}

Person.prototype.talk = function () {
  return "talking";
};
```

### A. `new Person("Mahya")`

```js
const me = new Person("Mahya");
```

- Creates an object.
- Sets its prototype to `Person.prototype`.
- Runs the constructor, so `name` is initialised.

```js
me.name; // "Mahya"
me.talk(); // "talking"
Object.getPrototypeOf(me) === Person.prototype; // true
```

### B. `Object.create(Person)`

```js
const mew = Object.create(Person);
```

This makes the `Person` **function object itself** the prototype of `mew`. It does not run the constructor.

```js
Object.getPrototypeOf(mew) === Person; // true
mew.name; // undefined
mew.talk; // undefined (talk is on Person.prototype)
```

This is usually not what you want when `Person` is a constructor function.

### C. `Object.create(Person.prototype)`

```js
const another = Object.create(Person.prototype);
```

This creates an object with the right prototype link, but it still does **not** run the constructor:

```js
Object.getPrototypeOf(another) === Person.prototype; // true
another.talk(); // "talking"
another.name;   // undefined
```

If you use this approach, you must initialise the instance yourself. For most everyday object creation, `new Person(...)` is the natural choice.

| Expression | Prototype of result | Runs `Person`? | Initialises `name`? |
|---|---|---:|---:|
| `new Person("Mahya")` | `Person.prototype` | Yes | Yes |
| `Object.create(Person)` | `Person` function | No | No |
| `Object.create(Person.prototype)` | `Person.prototype` | No | No |

---

## 10. Three common ways to create an inheritance chain

There are several ways to connect objects in JavaScript. These are three common patterns to recognise.

### Way 1: `Object.create()` — direct object-to-object delegation

Use an existing object as the prototype of a new object.

```js
const person = {
  introduce() {
    return `Hi, I'm ${this.name}`;
  }
};

const student = Object.create(person);
student.name = "Mahya";
student.study = function () {
  return "Studying";
};

console.log(student.introduce()); // "Hi, I'm Mahya"
console.log(student.study());     // "Studying"
```

This is a direct and explicit way to create a prototype link. It does not call a constructor function.

### Way 2: Constructor functions + `new` + `Object.create()`

This is the traditional constructor-function inheritance pattern.

```js
function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  return `Hi, I'm ${this.name}`;
};

function Student(name, major) {
  Person.call(this, name); // Initialise Person's instance properties
  this.major = major;
}

// Make Student instances inherit from Person.prototype.
Student.prototype = Object.create(Person.prototype);

// Restore the constructor reference, which was replaced above.
Student.prototype.constructor = Student;

Student.prototype.study = function () {
  return `${this.name} is studying ${this.major}`;
};

const student = new Student("Mahya", "Computer Engineering");

console.log(student.introduce()); // "Hi, I'm Mahya"
console.log(student.study());     // "Mahya is studying Computer Engineering"
console.log(student instanceof Student); // true
console.log(student instanceof Person);  // true
```

Understand the two separate jobs:

- `Person.call(this, name)` runs the parent constructor with the child instance as `this`. It reuses the parent's initialisation logic.
- `Student.prototype = Object.create(Person.prototype)` links the child prototype to the parent prototype. This gives student instances access to inherited methods.

Why reset `.constructor`? Replacing `Student.prototype` with a new object also replaces its default `constructor` property. Setting it back is a useful convention, although `constructor` is not what makes inheritance work.

**Common mistake:**

```js
Student.prototype = Person.prototype; // Usually wrong
```

This makes both constructors share the exact same prototype object. Adding a method to `Student.prototype` would also add it to `Person.prototype`. Use `Object.create(Person.prototype)` to create a separate child prototype that delegates to the parent prototype.

### Way 3: ES6 classes + `extends`

This is the modern, readable syntax for constructor-based inheritance.

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    return `Hi, I'm ${this.name}`;
  }
}

class Student extends Person {
  constructor(name, major) {
    super(name); // Call the parent constructor
    this.major = major;
  }

  study() {
    return `${this.name} is studying ${this.major}`;
  }
}

const student = new Student("Mahya", "Computer Engineering");

console.log(student.introduce()); // "Hi, I'm Mahya"
console.log(student.study());     // "Mahya is studying Computer Engineering"
console.log(student instanceof Student); // true
console.log(student instanceof Person);  // true
```

`extends` sets up the prototype relationships. In simplified terms:

```text
student
  ↓
Student.prototype
  ↓
Person.prototype
  ↓
Object.prototype
  ↓
null
```

The class constructor objects are also linked for static inheritance, which is why static members can be inherited as well.

### Compare the three approaches

| Approach | How the prototype link is created | Runs a constructor? |
|---|---|---:|
| `Object.create(parentObject)` | Directly uses `parentObject` as the prototype | No |
| Constructor functions | `Child.prototype = Object.create(Parent.prototype)` | Yes, when using `new Child()`; parent initialisation is commonly invoked with `Parent.call(this, ...)` |
| Classes | `class Child extends Parent` | Yes; `super(...)` calls the parent constructor |

---

## 11. Extending classes: `extends` and `super`

`extends` creates a subclass (child class) from a base class (parent class).

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    return `${this.name} is eating`;
  }
}

class Dog extends Animal {
  bark() {
    return `${this.name} says woof`;
  }
}

const dog = new Dog("Buddy");

console.log(dog.eat());  // "Buddy is eating"
console.log(dog.bark()); // "Buddy says woof"
```

`Dog` inherits `eat()` from `Animal.prototype` and defines `bark()` on `Dog.prototype`.

### 11.1 `super()` in a constructor

If a child class defines its own constructor, it must call `super(...)` before using `this`:

```js
class Student extends Person {
  constructor(name, major) {
    super(name);
    this.major = major;
  }
}
```

`super(name)` calls the parent class constructor and initialises the instance. In a derived class constructor, using `this` before `super()` causes a `ReferenceError`.

If the child class does not need extra constructor logic, it can omit its constructor entirely; the parent's constructor is used for construction.

### 11.2 `super.method()`

`super` can also be used inside a method to call a method from the parent prototype:

```js
class Animal {
  speak() {
    return "Some sound";
  }
}

class Dog extends Animal {
  speak() {
    return `${super.speak()} — woof!`;
  }
}

const dog = new Dog();
dog.speak(); // "Some sound — woof!"
```

`super.speak()` is not simply a variable referring to the parent object. It performs a super-property lookup using the method's home object, while the method call's `this` remains the current instance.

### 11.3 Method overriding

A child class can define a method with the same name as a parent method. The child method is found first and therefore overrides the inherited method for child instances.

```js
class Animal {
  makeSound() {
    return "An animal sound";
  }
}

class Cat extends Animal {
  makeSound() {
    return "Meow";
  }
}

new Cat().makeSound(); // "Meow"
new Animal().makeSound(); // "An animal sound"
```

The parent's method still exists. It can be called from the override with `super.makeSound()`.

### 11.4 Static members

A static method belongs to the class itself, not to instances or the instance prototype.

```js
class Person {
  static species() {
    return "Human";
  }
}

Person.species(); // "Human"

const me = new Person();
// me.species(); // TypeError: not an instance method
```

A subclass also inherits static members through the constructor chain:

```js
class Student extends Person {}

Student.species(); // "Human"
```

### 11.5 Getters and setters

Getters and setters define property access behaviour on the prototype:

```js
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(value) {
    const [first, ...rest] = value.split(" ");
    this.firstName = first;
    this.lastName = rest.join(" ");
  }
}

const me = new Person("Mahya", "Cheraghii");
console.log(me.fullName); // Read like a property
me.fullName = "Mahya Smith";
```

---

## 12. `instanceof` and constructor references

`instanceof` checks whether a constructor's `.prototype` appears somewhere in an object's prototype chain.

```js
class Person {}
class Student extends Person {}

const student = new Student();

student instanceof Student; // true
student instanceof Person;  // true
student instanceof Object;  // true
```

It does **not** simply compare an object's `constructor` property with the class name. It checks the prototype chain (subject to customisation through `Symbol.hasInstance`).

You can inspect the direct prototype:

```js
Object.getPrototypeOf(student) === Student.prototype; // true
```

And the inherited parent link:

```js
Object.getPrototypeOf(Student.prototype) === Person.prototype; // true
```

---

## 13. Property lookup, assignment, and deletion

Reading and writing properties behave differently when inheritance is involved.

### Reading

JavaScript checks the object first, then its prototype chain.

```js
const defaults = { theme: "light" };
const settings = Object.create(defaults);

settings.theme; // "light" (inherited)
```

### Assigning

A normal assignment usually creates or updates an own property on the receiver. It does not normally change the inherited property.

```js
settings.theme = "dark";

console.log(settings.theme); // "dark" (own property)
console.log(defaults.theme); // "light" (unchanged)
Object.hasOwn(settings, "theme"); // true
```

### Deleting

`delete` removes an own configurable property. It does not delete an inherited property from the prototype.

```js
delete settings.theme;

console.log(settings.theme); // "light" (inherited again)
```

This is one reason shared mutable objects on prototypes can be surprising. Be especially careful with arrays and objects stored as prototype properties: all instances can see and mutate the same referenced value.

```js
function TeamMember() {}
TeamMember.prototype.tasks = [];

const first = new TeamMember();
const second = new TeamMember();

first.tasks.push("Review code");
console.log(second.tasks); // ["Review code"] — shared array!
```

Put per-instance arrays and objects in the constructor instead:

```js
function TeamMember() {
  this.tasks = [];
}
```

---

## 14. Why use inheritance?

Inheritance can be useful when several types share a genuine, stable relationship and common behaviour.

For example, a `Student` is a kind of `Person`, so it may make sense for `Student` to inherit common person behaviour.

Benefits:

- **Code reuse:** common methods can live in one parent prototype.
- **Consistency:** shared behaviour has one implementation.
- **Specialisation:** subclasses can add their own methods or override parent methods.
- **Polymorphism:** different subclasses can respond to the same method call in their own way.

### Polymorphism example

```js
class Notification {
  send() {
    return "Sending a notification";
  }
}

class EmailNotification extends Notification {
  send() {
    return "Sending an email";
  }
}

class SmsNotification extends Notification {
  send() {
    return "Sending an SMS";
  }
}

const notifications = [
  new EmailNotification(),
  new SmsNotification()
];

for (const notification of notifications) {
  console.log(notification.send());
}
```

The same interface (`send()`) produces behaviour appropriate to each object.

### When inheritance may be a poor fit

Inheritance creates a tight relationship between parent and child. A change to a parent can affect every subclass. Deep inheritance trees can also make behaviour difficult to follow.

Do not use inheritance only to avoid repeating a few lines of code. Prefer it when the child really is a specialised kind of the parent and can safely fulfil the parent's expected behaviour.

---

## 15. Inheritance vs. composition

**Inheritance** means an object gets behaviour through its prototype chain.

**Composition** means an object is built by combining smaller behaviours or capabilities.

Example of composition:

```js
const canEat = {
  eat() {
    return `${this.name} is eating`;
  }
};

const canWalk = {
  walk() {
    return `${this.name} is walking`;
  }
};

const person = {
  name: "Mahya",
  ...canEat,
  ...canWalk
};
```

Here, spread copies the methods as own properties; this particular example is not prototypal inheritance.

Composition can make behaviour more flexible because an object can combine capabilities without fitting into a strict parent-child hierarchy. In real applications, composition is often preferable to building a long inheritance chain.

A related technique is a **mixin**, which adds a set of methods to a class or object. Mixins can be useful, but be careful about name collisions and unclear ownership of behaviour.

---

## 16. Common mistakes and important distinctions

### Mistake 1: Confusing `.prototype` with `__proto__`

```js
Person.prototype; // Prototype object used by instances created with `new Person()`
me.__proto__;     // Legacy way to access me's actual prototype
```

They refer to different things.

### Mistake 2: Thinking `Object.create(Person)` creates a Person instance

It does not. It makes the `Person` function object the new object's prototype. To create an object that delegates to `Person.prototype`, use `Object.create(Person.prototype)`—but remember, this does not run the constructor.

### Mistake 3: Thinking inherited methods are copied to every object

They are not copied. Property lookup follows the prototype chain.

### Mistake 4: Putting instance-specific data on the prototype

A value such as `name` usually belongs to each instance. A shared method such as `talk()` usually belongs on the prototype.

### Mistake 5: Replacing a child prototype with the parent's exact prototype

Avoid `Child.prototype = Parent.prototype`. Use `Object.create(Parent.prototype)` in the constructor-function pattern.

### Mistake 6: Forgetting `super()` in a derived class constructor

Call `super(...)` before accessing `this` in a subclass constructor.

### Mistake 7: Assuming `__proto__` is the recommended API

Use `Object.getPrototypeOf()` to inspect a prototype and normally use `Object.create()` to establish one at creation time.

### Mistake 8: Assuming every object inherits from `Object.prototype`

Objects created with `Object.create(null)` have no prototype. Also, some built-in objects have different prototype chains.

---

## 17. A complete example: people, students, and developers

This example combines constructors, own properties, shared methods, inheritance, and method overriding.

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    return `Hi, I'm ${this.name}`;
  }
}

class Student extends Person {
  constructor(name, subject) {
    super(name);
    this.subject = subject;
  }

  introduce() {
    return `${super.introduce()}. I study ${this.subject}.`;
  }
}

class Developer extends Person {
  constructor(name, language) {
    super(name);
    this.language = language;
  }

  code() {
    return `${this.name} codes in ${this.language}`;
  }
}

const student = new Student("Mahya", "Computer Engineering");
const developer = new Developer("Sara", "JavaScript");

console.log(student.introduce()); // Hi, I'm Mahya. I study Computer Engineering.
console.log(developer.introduce()); // Hi, I'm Sara
console.log(developer.code()); // Sara codes in JavaScript

console.log(Object.getPrototypeOf(student) === Student.prototype); // true
console.log(Object.getPrototypeOf(Student.prototype) === Person.prototype); // true
console.log(student instanceof Person); // true
```

Think about the relationships:

```text
student
  └── Student.prototype
        └── Person.prototype
              └── Object.prototype
                    └── null
```

`student.name` and `student.subject` are own properties. `introduce()` is found on `Student.prototype` (because it overrides the parent method). `Person.prototype` is still further up the chain.

---

## 18. Quick reference

| Concept | Meaning |
|---|---|
| Prototype | An object used as the next place to look up missing properties |
| `[[Prototype]]` | An object's internal prototype link |
| `__proto__` | Legacy accessor for the internal prototype link |
| `Constructor.prototype` | Object used as the prototype for instances created with `new Constructor()` |
| `Object.create(proto)` | Creates an object whose prototype is `proto`; does not call a constructor |
| `new Constructor()` | Creates an object, links its prototype, runs the constructor, and returns the instance (unless another object is returned) |
| Prototype chain | The sequence of prototype links followed during property lookup |
| Own property | A property stored directly on the object |
| Inherited property | A property found somewhere on the object's prototype chain |
| `extends` | Declares a class subclass and sets up prototype inheritance |
| `super()` | Calls the parent constructor from a derived class constructor |
| `super.method()` | Looks up and calls a parent method |
| `instanceof` | Checks whether a constructor's prototype appears in an object's prototype chain |
| Shadowing | An own property takes precedence over an inherited property of the same name |
| Polymorphism | Different object types provide their own behaviour behind a shared interface |

---

## 19. Interview questions to test your understanding

Try answering these without looking at the notes.

1. What is the difference between `Person.prototype` and `Object.getPrototypeOf(me)`?
2. What does `new` do?
3. Why is `me.talk === you.talk` usually `true` when `talk` is a class method?
4. What is the difference between `Object.create(Person)` and `Object.create(Person.prototype)`?
5. Does `Object.create(Person.prototype)` run the `Person` constructor?
6. How does JavaScript find an inherited property?
7. What happens when an object has an own property with the same name as an inherited property?
8. What are the two jobs performed in the constructor-function inheritance pattern: `Parent.call(this, ...)` and `Child.prototype = Object.create(Parent.prototype)`?
9. Why do we call `super()` in a derived class constructor?
10. When might composition be a better choice than inheritance?

### Answers

1. `Person.prototype` is the object used as the prototype for instances made with `new Person()`. `Object.getPrototypeOf(me)` returns the actual prototype of `me`.
2. It creates an object, links it to the constructor's prototype, calls the constructor with the new object as `this`, and returns the instance unless the constructor returns another object.
3. Both instances find the same function on `Person.prototype`; the method is not recreated for each instance.
4. The first uses the `Person` function object as the prototype. The second uses `Person.prototype`.
5. No. It only creates the prototype link.
6. It checks the object itself, then each prototype in order, stopping when it finds the property or reaches `null`.
7. The own property shadows the inherited property during lookup.
8. `Parent.call` runs parent initialisation logic on the child instance. `Object.create` links the child prototype to the parent prototype so child instances inherit parent methods.
9. It initialises the parent part of the instance. In a derived class constructor, `this` cannot be used before `super()`.
10. When you want to combine independent capabilities without creating a rigid or deep parent-child hierarchy.

---

## Final mental model

Keep these four ideas separate:

1. **Instance:** the object you create, such as `me`.
2. **Own properties:** data or methods stored directly on that instance.
3. **Prototype:** another object that the instance delegates property lookups to.
4. **Prototype chain:** the sequence of prototype links JavaScript follows when a property is not found directly on the instance.

For the common class pattern:

```js
class Person {
  constructor(name) {
    this.name = name; // Own property on each instance
  }

  talk() {            // Shared method on Person.prototype
    return `${this.name} is talking`;
  }
}

const me = new Person("Mahya");
```

`me` owns `name`; `talk` lives on `Person.prototype`; and `me`'s internal `[[Prototype]]` points to `Person.prototype`.
