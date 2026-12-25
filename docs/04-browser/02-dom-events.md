# What is an event listener

event listener takes 2 or 3 parameters.
the first one is the event we are listening to like `click` and the second one is a call back function

in the callback function we get the event as `e` and this event is an object with lots of methods and properties.
the most important one is the terget which is the element that we clicked on.
for example if we click on a button we get this":

```js
element.addEventListener("click", (e) => {
  console.log(e.target);
}); // <div class="button">...</div>
```

we can add multiple eventlisteners on a single element and they run in the order we defined them.

# Event propagaation

we have 2 ways for event propagation in the DOM tree

when we have nested HTML elements (like a parent and child)
if an event happens on a child it also propagates to it's parent
so if u click on a div the eventlistener of it parents will run too.

so now the question is in which sequence the events happen?

## 1- Event Bubbling

first the child and then the nearest parent and too the farthest parent in the order.

by default this is true.

the events move up through the hierarchy till it reaches the DOM

## 2- Event Capturing/Trickling

it strats with the parent and goes to the last child

it captures down the DOM tree.

we can pass an option to the eventListenr to activate cpature event bc by default it is false.

```js
element.addEventListener(
  "click",
  (e) => {
    console.log(e.target);
  },
  { capture: true },
);
```

here we want this event to be
a capture event so it starts with the farthest parent to the child

## propagation of an event

if we want no more capturing or bubbling(next eventListeners don't get called) we can use this method to prevent those:

```js
(e) => {
  e.stopPropagation();
  console.log("propagation stoped");
};
```

## NOTE:

so if we click on the middle element in case of bubbling the element and then it parent but in case of capturing first the parent and then the element but never the child!!!

what if we havae a mix of bubbling abnd capturing for nested elements? i didn't get it

## delete an event after some time

pass `{once : ture}` to the call back function

```js
element.addEventListener("click", func);

setTimeout(() => {
  element.removeEventListener("click", func);
}, 2000);

function func() {
  console.log("lablabla");
}
```

## Delegate Events

it is based on event bubbling. and it's a better way to handle events.

```js
const divs = documment.querySelectorAll("div");

divs.forEach((div) => {
  div.addEventListener("click", (e) => {
    console.log(e.target);
  });
});
```

but what if we make a new div? it doesn't have any eventListeners. so instead of attaching eventListeners individually to the elements

```js
document.addEventListener("click", (e) => {
  if (e.target.matches("div")) {
    console.log("u clicked a div!");
  }
});
```

or we can use document.querySelector

```js
document.querySelector("#category").addEventListener('click',(e)=>{
    console.log(e.target.id);
    if(e.target.tagName == "LI"){
    window.location.href = "/" + e.target.id;
    }
}):
```

so we can make it a function

```js
addGlobalEventListenen("click", "div", e => 1 console. log("hi"));

function addGlobalEventListener (type, selector, callback) {
document.addEventListener(type, e => {
if (e.target.matches(selector)) callback(e)
} )};
```

benefits: saving memory, writing less code, better efficieny, DOM manipulation
limitaions: some events don't bubble up (?), can't use stop propagation bc we want events to bubble up(why?)

## common eventListeners

• onClick
• onBlur
• onChange
• onFocus

what are these? and what are other important things?
