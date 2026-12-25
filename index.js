// // var, const, let
// var a = 0;
// const b = 9;
// let c = 8;

// function counter() {
//   console.log(a, b, c);
// }

// counter();

// //promise
// const cart = ["shoes", "pants", "kurta"];

// const promise = createOrder(cart);

// console.log(promise);

// // consumer
// promise
//   .then(function (orderId) {
//     console.log(orderId);
//     return orderId;
//   })
//   .catch(function (err) {
//     console.log(err.message);
//   });

// // Producer
// function createOrder(cart) {
//   const pr = new Promise(function (resolve, reject) {
//     // Validate cart
//     if (cart.length === 0) {
//       const err = new Error("Cart is not valid");
//       reject(err);
//       return;
//     }

//     // Create order
//     const orderId = "12345";

//     setTimeout(function () {
//       resolve(orderId);
//     }, 5000);
//   });

//   return pr;
// }

// // await vs then
// const p = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise Resolved Value!!");
//   }, 10000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise Resolved Value!!");
//   }, 5000);
// });

// async function handlePromise() {
//   // JS Engine waits for promise to be resolved
//   const val = await p;
//   console.log("Namaste JavaScript");
//   console.log(val);

//   const val2 = await p2;
//   console.log("Namaste JavaScript2");
//   console.log(val2);
// }
// handlePromise();

// console.log("dddd");

// // fetch
// const API_URL = "https://api.github.com/users/mahyacheraghii";
// async function fetchData() {
//   const data = await fetch(API_URL);
//   const jsonValue = await data.json();
//   console.log(jsonValue);
// }
// fetchData();
// or
// fetch(API_URL)
//   .then((res) => res.json())
//   .then((res) => console.log(res));

// // this
// "use strict";
// function x() {
//   console.log(this);
// }

// x();
// window.x();

// const obj = {
//   name: "mahya",
//   x: () => {
//     console.log(this);
//   },
// };
// obj.x();

// function y() {
//   const obj = {
//     name: "mahya",
//     x: () => {
//       console.log(this);
//     },
//   };
//   obj.x();
// }
// y();

// // arrays and objects
// const original = [1, 2, 3, { name: "mahya" }];
// const copy = [...original];

// copy.push(4);

// copy[3].name = "mahya changed";
// console.log(original); // [1, 2, 3, { name: "mahya changed" }]
// console.log(copy); // [1, 2, 3, { name: "mahya changed" }]

// // how can we fix this? we can use deep copy
// const original2 = [1, 2, 3, { name: "mahya" }];
// const copy2 = JSON.parse(JSON.stringify(original2));

// copy2.push(4);

// copy2[3].name = "mahya changed";
// console.log(original2); // [1, 2, 3, { name: "mahya" }]
// console.log(copy2); // [1, 2, 3, { name: "mahya changed" }]

// Prototype ///////////////////////////////////////////////////////////////////////////////////////
// // create an object with a special prototype
// const productObject = {
//   productName: "product",
//   getImage() {
//     console.log("product image fetched");
//   },

//   addToCart() {
//     console.log("product added to cart");
//   },
// };

// const shoe = Object.create(productObject);
// shoe.price = 100;
// shoe.productName = "shoe";

// shoe.addToCart = function () {
//   console.log("shoe added to cart!!!!!");
// };

// shoe.addToCart();
// console.log(shoe.productName);

// console.log(shoe);
// console.log(shoe.__proto__);
// console.log(Object.getPrototypeOf(shoe));

// console.log(productObject);
// console.log(Object.getPrototypeOf(productObject) === productObject.__proto__);

// console.log(shoe.__proto__ === productObject);

// console.log(
//   Object.getPrototypeOf(shoe) === Object.getPrototypeOf(productObject),
// ); // !!!!!!

// // creating an object using class
// class ProductClass {
//   constructor(name, price, id) {
//     this.name = name;
//     this.price = price;
//     this.id = id;
//   }
//   getImage() {
//     console.log("product image fetched");
//   }

//   addToCart() {
//     console.log("product added to cart");
//   }
// }

// // new makes a new object, calls the constructor function, makes this refer to the new object, sets the values of the properties, links the prototype of the object to class.prototype and returns the object
// const bag = new ProductClass("bag", 100, 1);

// bag.addToCart = function () {
//   console.log("bag added to cart!!!!!");
// };

// bag.addToCart();

// const bag2 = new ProductClass("bag2", 200, 2);

// bag2.addToCart();

// console.log(bag);
// console.log(bag.__proto__);
// console.log(bag.__proto__ === Object.getPrototypeOf(bag));

// console.log(bag2.hasOwnProperty("addToCart"));
// console.log(bag.addToCart === bag2.addToCart);
// console.log(bag.getImage === bag2.getImage);

// console.log(ProductClass.prototype);
// console.log(ProductClass.__proto__);
// console.log(ProductClass.prototype === ProductClass.__proto__);

// console.log(bag.__proto__ === ProductClass.prototype);
// console.log(
//   Object.getPrototypeOf(ProductClass) === Object.getPrototypeOf(bag2),
// );

// // creating an object using function constructor
// function ProductConstructor(name, price, id) {
//   this.name = name;
//   this.price = price;
//   this.id = id;

//   this.addToCart = function () {
//     console.log("added to cart");
//   }; // this is not a good idea because this function will be created for every object and will take up memory
// }

// // this will be shared among all objects created using this constructor function
// ProductConstructor.prototype.getImage = function () {
//   console.log("product image fetched");
// };

// // A common pattern is:
// // - Put instance-specific data on each instance (this inside a constructor).
// // - Put shared methods on the constructor's prototype.

// const socks = new ProductConstructor("socks", 50, 2);
// const socks2 = new ProductConstructor("socks2", 50, 3);

// console.log(socks.getImage === socks2.getImage);
// console.log(socks.addToCart === socks2.addToCart);

// console.log(socks.__proto__);
// console.log(socks.__proto__ === ProductConstructor.prototype);

// // creating an object using function factory which allows us to use benefits of clousers and hidden properties
// function createProduct(name, price, id) {
//   let discount = 10;
//   return {
//     name,
//     price,
//     id,

//     getImage() {
//       console.log("product image fetched");
//     },

//     addToCart() {
//       console.log("product added to cart");
//     },

//     getPrice() {
//       return price - discount;
//     },
//   };
// }

// const scarf = createProduct("scarf", 230, 2);
// const scarf2 = createProduct("scarf2", 230, 3);

// console.log(scarf.hasOwnProperty("addToCart")); /// !!!

// console.log(scarf.__proto__);
// console.log(createProduct.prototype);
// console.log(scarf.__proto__ === createProduct.prototype); // !!!!

// // example
// class Notification {
//   send() {
//     return "Sending a notification";
//   }
// }

// class EmailNotification extends Notification {
//   send() {
//     return "Sending an email";
//   }
// }

// class SmsNotification extends Notification {
//   send() {
//     return "Sending an SMS";
//   }
// }

// const notifications = [new EmailNotification(), new SmsNotification()];

// for (const notification of notifications) {
//   console.log(notification.send());
// }

// // example
// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   introduce() {
//     return `Hi, I'm ${this.name}`;
//   }
// }

// class Student extends Person {
//   constructor(name, subject) {
//     super(name);
//     this.subject = subject;
//   }

//   introduce() {
//     return `${super.introduce()}. I study ${this.subject}.`;
//   }
// }

// class Developer extends Person {
//   constructor(name, language) {
//     super(name);
//     this.language = language;
//   }

//   code() {
//     return `${this.name} codes in ${this.language}`;
//   }
// }

// const student = new Student("Mahya", "Computer Engineering");
// const developer = new Developer("Sara", "JavaScript");

// console.log(student.introduce()); // Hi, I'm Mahya. I study Computer Engineering.
// console.log(developer.introduce()); // Hi, I'm Sara
// console.log(developer.code()); // Sara codes in JavaScript

// console.log(Object.getPrototypeOf(student) === Student.prototype); // true
// console.log(Object.getPrototypeOf(Student.prototype) === Person.prototype); // true
// console.log(student instanceof Person); // true

// let a = Math.floor(Math.random() * 20) + 1;
// let guess = Number(prompt("enter a number: "));
// let n = 1;
// while (a !== guess) {
//   if (a > guess) {
//     guess = Number(prompt("go higher: "));
//   } else if (a < guess) {
//     guess = Number(prompt("go lower: "));
//   }
//   n = n++;
// }
// console.log("you guessed it right in ", n, " times!");

// let arr = [];
// // let n = 1;
// let input = "";
// let task = [];
// let tasks;

// // function obj(name, number) {
// //   return {
// //     name: name,
// //     number: number,
// //   };
// // }

// while (input !== "done") {
//   input = prompt("enter ur tasks: ");
//   if (input === "done") break;
//   tasks = input.split(",").map((a) => a.trim());

//   //   for (task of tasks) {
//   //     // task = obj(task, n);
//   //     arr.push(task);
//   //     // n++;
//   //   }
//   arr.push(...tasks);
// }

// for (task in arr) {
//   console.log(`${task}- ${arr[task]}`);
// }

// // for (task of arr) {
// //   console.log(`${task.numer}- ${task.name}`);
// // }

// const products = [
//   { id: 0, name: "milk", price: 30000, quantity: 4 },
//   { id: 1, name: "cheese", price: 40000, quantity: 0 },
//   { id: 2, name: "yoghurt", price: 20000, quantity: 0 },
// ];

// const cartCount = document.querySelector("#cart-count");
// const buttons = document.querySelectorAll("button");
// const priceCount = document.querySelector("#price-count");

// buttons.forEach(function (button) {
//   button.addEventListener("click", function (event) {
//     products[event.target.id].quantity++;
//     const quantity = products.reduce((acc, item) => acc + item.quantity, 0);
//     cartCount.textContent = ` ${quantity} Products in your cart`;
//     const price = products.reduce(
//       (acc, item) => acc + item.quantity * item.price,
//       0,
//     );
//     priceCount.textContent = `Total price ${price}$`;
//   });
// });

// const products = [
//   { id: 1, name: "Laptop", price: 1200, category: "electronics", quantity: 1 },
//   { id: 2, name: "Phone", price: 800, category: "electronics", quantity: 2 },
//   { id: 3, name: "Book", price: 20, category: "education", quantity: 5 },
//   {
//     id: 4,
//     name: "Headphones",
//     price: 100,
//     category: "electronics",
//     quantity: 3,
//   },
//   { id: 5, name: "Notebook", price: 10, category: "education", quantity: 10 },
// ];

// const cheap = products.filter((product) => product.price < 500);
// const electronics = products.filter(
//   (product) => product.category === "electronics",
// );
// const phone =
//   products.length > 0
//     ? products.find((product) => product.name === "Phone")
//     : 0;
// const names = products.map((product) => product.name);
// const avg =
//   products.reduce((acc, product) => acc + product.price, 0) / products.length;

// const total = products.reduceRight(
//   (acc, prod) => acc + prod.price * prod.quantity,
//   0,
// );

// const totalQuantity = products.reduce((acc, prod) => acc + prod.quantity, 0);
// const moreThanOne = products.filter((product) => product.quantity > 1);
// const tenPercentOff = total - (total * 10) / 100;
// const expensive = products.reduce((acc, max) =>
//   acc.price > max.price ? acc : max,
// );

// const users = [
//   { id: 1, name: "Alice", age: 24, isActive: true },
//   { id: 2, name: "Bob", age: 17, isActive: false },
//   { id: 3, name: "Charlie", age: 32, isActive: true },
//   { id: 4, name: "David", age: 19, isActive: true },
//   { id: 5, name: "Emma", age: 16, isActive: false },
// ];

// const adult = users.filter((user) => user.age >= 18);
// const isActive = users.filter((user) => user.isActive === true);
// const charlie = users.find((user) => user.name === "Charlie");
// const names = users.map((user) => user.name);
// const avgAge =
//   users.length !== 0
//     ? users.reduce((acc, user) => acc + user.age, 0) / users.length
//     : 0;
// const allAdult = users.every((user) => user.age >= 18);
// const atleastoneActive = users.some((user) => user.isActive === true);

// const transactions = [
//   { id: 1, title: "Coffee", amount: 5, type: "expense", category: "food" },
//   { id: 2, title: "Salary", amount: 2000, type: "income", category: "work" },
//   {
//     id: 3,
//     title: "Netflix",
//     amount: 15,
//     type: "expense",
//     category: "entertainment",
//   },
//   { id: 4, title: "Lunch", amount: 20, type: "expense", category: "food" },
//   { id: 5, title: "Freelance", amount: 500, type: "income", category: "work" },
//   {
//     id: 6,
//     title: "Shopping",
//     amount: 100,
//     type: "expense",
//     category: "shopping",
//   },
//   { id: 7, title: "Book", amount: 30, type: "expense", category: "education" },
// ];

// function getTransactionsByType(type) {
//   return transactions.filter((transaction) => transaction.type === type);
// }

// getTransactionsByType("income");
// getTransactionsByType("expense");

// function b(transactions) {
// const arr = {};
//   for (const obj of transactions) {
//     if (obj.type === "expense") {
//       if (obj.category in arr) {
//         arr[obj.category] += obj.amount;
//       } else {
//         arr[obj.category] = obj.amount;
//       }
//     }
//   }
//   return arr;
// }
// b(transactions);
// console.log(arr);

// const titles = [];
// function a(transactions) {
//   for (const i of transactions) {
//     titles.push(i.title[0].toUpperCase() + i.title.slice(1));
//   }
//   return transactions;
// }
// a(transactions);

// const titles = transactions.map((transaction) => transaction.title.toUpperCase());
// console.log(titles);

// const expensesByCategory = transactions.reduce((acc, transaction) => {
//   if (transaction.type === "expense") {
//     acc[transaction.category] =
//       (acc[transaction.category] || 0) + transaction.amount;
//   }

//   return acc;
// }, {});

// console.log(expensesByCategory);
