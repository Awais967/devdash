export const starter = `<!-- 1. External file (best) -->
<script src="app.js" defer></script>

<!-- 2. Inside the page -->
<script>
  console.log("Hello, DevDash!");
</script>

// 3. Quick test: open your browser, press F12,
//    go to the Console tab and type JavaScript there.`;

export const categories = [
    {
        id: "basics",
        title: "Variables & Data",
        tags: [
            {
                tag: "let / const",
                name: "Variables",
                what: "Variables store values. Use const for values that never change and let for values that will.",
                use: "Every program stores names, scores, prices and settings.",
                run: true,
                code: `const siteName = "DevDash";
let score = 10;
score = score + 5;

console.log(siteName);
console.log(score);`,
                tip: "Avoid var. Use const by default and let only when the value must change.",
            },
            {
                tag: "typeof",
                name: "Data Types",
                what: "The main types are string, number, boolean, undefined, null and object.",
                use: "Checking what kind of value you have before using it.",
                run: true,
                code: `console.log(typeof "hello");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof [1, 2, 3]);`,
                tip: "Arrays are objects in JavaScript. Use Array.isArray() to check for an array.",
            },
            {
                tag: "+ - * / % ===",
                name: "Operators",
                what: "Do math and compare values. Always use === (strict equal) instead of ==.",
                use: "Calculations, conditions and validations.",
                run: true,
                code: `console.log(10 + 5);
console.log(10 % 3);
console.log(5 === "5");
console.log(5 == "5");
console.log(true && false);
console.log(true || false);`,
                tip: "== converts types and can surprise you. === compares value and type.",
            },
            {
                tag: "`Hello ${name}`",
                name: "Template Literals",
                what: "Backticks let you put variables inside text with ${ } and write multi-line strings.",
                use: "Building messages, HTML snippets and URLs.",
                run: true,
                code: `const name = "Ali";
const lessons = 12;

console.log(\`Hello, \${name}!\`);
console.log(\`You finished \${lessons} lessons.\`);`,
            },
        ],
    },

    {
        id: "flow",
        title: "Decisions & Loops",
        tags: [
            {
                tag: "if / else",
                name: "Conditions",
                what: "Runs different code depending on whether something is true or false.",
                use: "Login checks, form validation and showing or hiding things.",
                run: true,
                code: `const age = 17;

if (age >= 18) {
  console.log("You can sign up");
} else {
  console.log("Too young for now");
}`,
            },
            {
                tag: "switch",
                name: "Switch",
                what: "Chooses one path out of many, based on a value.",
                use: "Menus, days of the week and status messages.",
                run: true,
                code: `const day = "Mon";

switch (day) {
  case "Mon":
    console.log("Start of the week");
    break;
  case "Fri":
    console.log("Almost weekend");
    break;
  default:
    console.log("Normal day");
}`,
                tip: "Do not forget break, or the next case also runs.",
            },
            {
                tag: "for / for...of",
                name: "Loops",
                what: "Repeat code many times, or go through every item of an array.",
                use: "Showing lists of products, lessons or comments.",
                run: true,
                code: `for (let i = 1; i <= 3; i++) {
  console.log("Lesson " + i);
}

const skills = ["HTML", "CSS", "JS"];
for (const skill of skills) {
  console.log("Learning " + skill);
}`,
            },
            {
                tag: "? :  and ||",
                name: "Ternary & Defaults",
                what: "The ternary is a short if/else in one line. || gives a fallback value.",
                use: "Quick labels like Welcome back / Please log in.",
                run: true,
                code: `const loggedIn = true;
console.log(loggedIn ? "Welcome back" : "Please log in");

const name = "" || "Guest";
console.log(name);`,
            },
        ],
    },

    {
        id: "functions",
        title: "Functions",
        tags: [
            {
                tag: "function",
                name: "Function",
                what: "A reusable block of code. It can take inputs (parameters) and give back a result (return).",
                use: "Anything you want to run more than once.",
                run: true,
                code: `function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Ali"));
console.log(greet("Sara"));`,
            },
            {
                tag: "=>",
                name: "Arrow Function",
                what: "A shorter way to write functions.",
                use: "Used everywhere in modern JavaScript and React.",
                run: true,
                code: `const add = (a, b) => a + b;
const double = (n) => n * 2;

console.log(add(2, 3));
console.log(double(8));`,
                tip: "If the body is one expression, you can skip the braces and the return word.",
            },
            {
                tag: "param = value",
                name: "Default Values",
                what: "Give a parameter a fallback value that is used when nothing is passed.",
                use: "Optional settings such as a default name or size.",
                run: true,
                code: `function welcome(name = "friend") {
  return "Welcome, " + name;
}

console.log(welcome());
console.log(welcome("Ali"));`,
            },
        ],
    },

    {
        id: "data",
        title: "Arrays & Objects",
        tags: [
            {
                tag: "[ ]",
                name: "Arrays",
                what: "An ordered list of values. The first item has index 0.",
                use: "Lists of products, users, messages and lessons.",
                run: true,
                code: `const tools = ["HTML", "CSS"];
tools.push("JavaScript");

console.log(tools);
console.log(tools.length);
console.log(tools[0]);
console.log(tools.includes("CSS"));`,
            },
            {
                tag: ".map()",
                name: "map",
                what: "Creates a new array by changing every item of the old one.",
                use: "Turning data into cards or list items in React.",
                run: true,
                code: `const nums = [1, 2, 3, 4];
const doubled = nums.map((n) => n * 2);

console.log(doubled);`,
            },
            {
                tag: ".filter() / .find()",
                name: "filter & find",
                what: "filter keeps all items that pass a test. find returns the first match.",
                use: "Search boxes, category filters and finding one user.",
                run: true,
                code: `const scores = [45, 80, 62, 91];

console.log(scores.filter((s) => s >= 60));
console.log(scores.find((s) => s > 90));`,
            },
            {
                tag: "{ }",
                name: "Objects",
                what: "Stores related values together as key and value pairs.",
                use: "A user, a product or settings are all objects.",
                run: true,
                code: `const student = {
  name: "Ali",
  level: "Beginner",
  skills: ["HTML", "CSS"],
};

console.log(student.name);
console.log(student["level"]);
student.level = "Intermediate";
console.log(student);`,
            },
            {
                tag: "{ a, b } = obj  /  ...",
                name: "Destructuring & Spread",
                what: "Destructuring pulls values out of objects. Spread (...) copies or merges arrays and objects.",
                use: "Everywhere in React: props, state and API data.",
                run: true,
                code: `const user = { name: "Ali", age: 20 };
const { name, age } = user;
console.log(name, age);

const a = [1, 2];
const b = [...a, 3, 4];
console.log(b);`,
            },
            {
                tag: "JSON",
                name: "JSON",
                what: "JSON.stringify turns data into text. JSON.parse turns text back into data.",
                use: "Sending data to servers and saving it in localStorage.",
                run: true,
                code: `const data = { name: "Ali", age: 20 };

const text = JSON.stringify(data);
console.log(text);

const back = JSON.parse(text);
console.log(back.name);`,
            },
        ],
    },

    {
        id: "dom",
        title: "DOM & Events",
        tags: [
            {
                tag: "querySelector",
                name: "Select & Change",
                what: "Finds an element on the page so JavaScript can change its text and style.",
                use: "Updating titles, prices and messages without reloading the page.",
                run: true,
                html: `<h3 id="title">Old title</h3>`,
                code: `const title = document.querySelector("#title");

title.textContent = "Changed by JavaScript!";
title.style.color = "#ff9500";`,
            },
            {
                tag: "addEventListener",
                name: "Click Events",
                what: "Runs a function when the user does something, like click, type or scroll.",
                use: "Every button, menu and form on the web.",
                run: true,
                html: `<button id="btn">Click me</button>
<p id="count">Clicks: 0</p>`,
                code: `let count = 0;
const btn = document.querySelector("#btn");
const text = document.querySelector("#count");

btn.addEventListener("click", () => {
  count++;
  text.textContent = "Clicks: " + count;
});`,
                tip: "Click the button in the Output box. It really works.",
            },
            {
                tag: "classList",
                name: "Add / Remove Classes",
                what: "Adds, removes or toggles CSS classes. This is how dark mode and menus work.",
                use: "Dark mode, open/close menus and active tabs.",
                run: true,
                html: `<style>.on{background:#ff9500;color:#000}</style>
<p id="box" style="padding:12px;border:1px solid #3a4050">Toggle my highlight</p>
<button id="t">Toggle</button>`,
                code: `const box = document.querySelector("#box");

document.querySelector("#t").addEventListener("click", () => {
  box.classList.toggle("on");
});`,
            },
            {
                tag: "input.value",
                name: "Read Input",
                what: "Reads what the user typed in an input field.",
                use: "Search boxes, forms and live previews.",
                run: true,
                html: `<input id="name" placeholder="Type your name" />
<p id="hello">Hello, stranger</p>`,
                code: `const input = document.querySelector("#name");
const hello = document.querySelector("#hello");

input.addEventListener("input", () => {
  hello.textContent = "Hello, " + (input.value || "stranger");
});`,
            },
            {
                tag: "createElement / append",
                name: "Create Elements",
                what: "Creates new HTML elements from JavaScript and adds them to the page.",
                use: "Todo lists, chat messages and dynamic cards.",
                run: true,
                html: `<button id="add">Add item</button>
<ul id="list"></ul>`,
                code: `let n = 0;

document.querySelector("#add").addEventListener("click", () => {
  n++;
  const li = document.createElement("li");
  li.textContent = "Item " + n;
  document.querySelector("#list").append(li);
});`,
            },
            {
                tag: "localStorage",
                name: "Save in Browser",
                what: "Saves small pieces of data in the browser, even after the page is refreshed.",
                use: "Remembering dark mode, a todo list or a logged in user.",
                noPreview: true,
                code: `localStorage.setItem("theme", "dark");

const theme = localStorage.getItem("theme");
console.log(theme);

localStorage.removeItem("theme");`,
                tip: "localStorage stores only text. Use JSON.stringify for arrays and objects. Try it in your own project.",
            },
        ],
    },

    {
        id: "async",
        title: "Async & Errors",
        tags: [
            {
                tag: "setTimeout / setInterval",
                name: "Timers",
                what: "setTimeout runs code once after a delay. setInterval repeats it again and again.",
                use: "Delays, auto-sliders, countdowns and notifications.",
                run: true,
                code: `console.log("Start");

setTimeout(() => {
  console.log("Runs after 1 second");
}, 1000);

console.log("End");`,
                tip: "Notice that End prints before the timeout. JavaScript does not wait.",
            },
            {
                tag: "Promise",
                name: "Promises",
                what: "A Promise is a value that will arrive in the future. then() runs when it is ready.",
                use: "Waiting for data from servers and files.",
                run: true,
                code: `const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

wait(800).then(() => console.log("Done waiting!"));
console.log("Waiting...");`,
            },
            {
                tag: "async / await",
                name: "Async / Await",
                what: "A cleaner way to write code that waits. await pauses inside an async function.",
                use: "Almost all modern code that talks to servers.",
                run: true,
                code: `const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  console.log("Loading...");
  await wait(1000);
  console.log("Loaded!");
}

run();`,
            },
            {
                tag: "fetch()",
                name: "Fetch Data",
                what: "Gets data from a server or an API and returns it as JSON.",
                use: "Weather apps, product lists and anything that loads data online.",
                run: true,
                code: `async function loadTodo() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json();
    console.log(data.title);
  } catch (err) {
    console.log("Could not load: " + err.message);
  }
}

loadTodo();`,
                tip: "This one needs internet. Real apps use fetch to talk to backends.",
            },
            {
                tag: "try / catch",
                name: "Error Handling",
                what: "Catches errors so your page does not break. The catch block runs when something fails.",
                use: "Bad JSON, failed network calls and wrong user input.",
                run: true,
                code: `try {
  const user = JSON.parse("not valid json");
  console.log(user);
} catch (err) {
  console.log("Something went wrong: " + err.name);
}`,
            },
        ],
    },
];

export const mistakes = [
    "Using = (assign) instead of === (compare) inside an if condition.",
    "Forgetting to close a bracket or parenthesis.",
    "Using a variable before it is declared.",
    "Trying to change a const value.",
    "Running DOM code before the HTML has loaded (use defer or put the script at the end).",
    "Not handling errors from fetch with try / catch.",
    'Mixing up the string "5" with the number 5.',
];

export const practice = [
    "Build a counter with + and - buttons.",
    "Make a todo list that adds items from an input box.",
    "Fetch data from a public API and show it on the page.",
];