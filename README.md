# JavaScript Learning Repository

This repository is for learning JavaScript through notes and hands-on practice. The Markdown guides explain the concepts; `index.js` and `index.html` are places to experiment with what you learn.

Most lessons were learned from Akshay Saini's [Namaste JavaScript playlist on YouTube](https://www.youtube.com/results?search_query=Namaste+JavaScript+Akshay+Saini+playlist).

## Practice JavaScript

Write and run small examples in `index.js`. existing examples are commented out, so uncomment or replace a section when you want to try it.

Run JavaScript with Node.js from the repository root:

```sh
node index.js
```

To practice browser JavaScript, open `index.html` in a browser. It loads `index.js`, and you can see output with the browser's developer console. Browser APIs such as `document`, `window`, and DOM events are available in the browser, not in a regular Node.js process.

## Repository structure

```text
.
├── docs/
│   ├── README.md
│   ├── 01-foundations/
│   ├── 02-runtime/
│   ├── 03-objects-and-inheritance/
│   ├── 04-browser/
│   └── 05-practice/
├── index.html
└── index.js
```

- `docs/01-foundations/` covers core syntax and concepts such as variables, scope, arrays, functions, and loops.
- `docs/02-runtime/` explains the JavaScript engine, event loop, Promises, `async`/`await`, and timers.
- `docs/03-objects-and-inheritance/` covers `this`, prototypes, closures, and classes.
- `docs/04-browser/` covers the DOM, events, forms, Fetch, storage, and browser DevTools.
- `docs/05-practice/` contains exercises, project ideas, and interview review topics.
- [`docs/README.md`](docs/README.md) is the index for the learning notes.
- `index.js` is the JavaScript practice file; `index.html` loads it for browser-based practice.

## Suggested learning path

1. Start with [`docs/README.md`](docs/README.md) and follow the numbered guides in `01-foundations`.
2. After each topic, add a small example to `index.js` and run it with Node.js.
3. Move on to `02-runtime` to understand asynchronous JavaScript, then `03-objects-and-inheritance`.
4. Read `04-browser` while experimenting through `index.html` and the browser console.
5. Use the exercises and projects in `05-practice` to revisit concepts and build confidence.

Read actively: predict what an example will do, run it, inspect the result, and change one thing at a time. Some topics depend on earlier ones, so work through the numbered files in order when possible.
