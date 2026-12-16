export const starter = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My JavaScript Page</title>
  </head>
  <body>
    <h1 id="title">Hello!</h1>
    <script src="app.js" defer></script>
  </body>
</html>`;

export const categories = [
  {
    id: "basics",
    title: "Basics",
    tags: [
      {
        tag: "console.log()",
        name: "Print to Console",
        what: "Prints a value so you can see what your code is doing.",
        use: "Testing code and finding bugs while you learn.",
        code: `console.log("Hello, DevDash!");
console.log(2 + 3);
console.log(true);`,
        run: true,
        tip: "On a real page, press F12 and open the Console tab to see the output.",
      },
      {
        tag: "let / const",
        name: "Variables",
        what: "A variable is a named box that stores a value. const never changes, let can change.",
        use: "Storing names, scores, prices and any data your app needs.",
        code: `const name = "Ali";
let score = 10;
score = score + 5;
console.log(name);
console.log(score);`,
        run: true,
        tip: "Use const by default and let only when the value must change.",
      },
      {
        tag: "typeof",
        name: "Data Types",
        what: "Every value has a type: string, number, boolean, undefined, object and more.",
        use: "Checking what kind of value you are working with.",
        code: `console.log(typeof "Hello");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof [1, 2]);
console.log(typeof undefined);`,
        run: true,
        tip: "Arrays are a kind of object, so typeof [1, 2] gives object.",
      },
      {
        tag: "+ - * / %",
        name: "Operators",
        what: "Symbols that calculate or compare values.",
        use: "Math, totals, discounts and comparing values.",
        code: `console.log(10 + 3);
console.log(10 % 3);
console.log(2 ** 3);
console.log(5 === "5");
console.log(5 == "5");`,
        run: true,
        tip: "Always use === (strict equal). It also checks the type, so 5 === '5' is false.",
      },
      {
        tag: "String methods",
        name: "Working with Text",
        what: "Strings come with built-in tools to change and check text.",
        use: "Cleaning user input, searching text and changing letter case.",
        code: `const text = "  Learn JavaScript  ";
console.log(text.trim());
console.log(text.toUpperCase());
console.log(text.length);
console.log("Hello " + "World");
console.log(text.includes("Java"));`,
        run: true,
        tip: "trim() removes the extra spaces from both ends of a string.",
      },
      {
        tag: "Math",
        name: "Numbers and Math",
        what: "The Math object has tools for rounding, finding the biggest number and more.",
        use: "Prices, random numbers, scores and percentages.",
        code: `console.log(Math.round(4.6));
console.log(Math.max(3, 9, 5));
console.log((3.14159).toFixed(2));
console.log(Number("42") + 1);`,
        run: true,
        tip: "Number('42') turns text into a real number.",
      },
    ],
  },

  {
    id: "control",
    title: "Decisions & Loops",
    tags: [
      {
        tag: "if / else",
        name: "Conditions",
        what: "Runs one block of code if a condition is true and another block if it is false.",
        use: "Login checks, age checks and showing different messages.",
        code: `const age = 18;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Child");
}`,
        run: true,
        tip: "Change age to 10 and run it again to see the other branch.",
      },
      {
        tag: "&& || !",
        name: "Logical Operators",
        what: "&& means and, || means or, and ! flips true to false.",
        use: "Combining several conditions in one check.",
        code: `const hasTicket = true;
const isAdult = false;
console.log(hasTicket && isAdult);
console.log(hasTicket || isAdult);
console.log(!hasTicket);`,
        run: true,
      },
      {
        tag: "switch",
        name: "Switch Statement",
        what: "Chooses one block of code from many options.",
        use: "Days of the week, menu choices and status codes.",
        code: `const day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Another day");
}`,
        run: true,
        tip: "Do not forget break, or the code keeps running into the next case.",
      },
      {
        tag: "for",
        name: "For Loop",
        what: "Repeats a block of code a fixed number of times.",
        use: "Counting, building lists and going through data.",
        code: `for (let i = 1; i <= 5; i++) {
  console.log("Number " + i);
}`,
        run: true,
        tip: "The three parts are: start, condition and step.",
      },
      {
        tag: "while",
        name: "While Loop",
        what: "Repeats a block of code as long as a condition stays true.",
        use: "Countdowns and loops where you do not know the count in advance.",
        code: `let count = 3;
while (count > 0) {
  console.log(count);
  count--;
}
console.log("Go!");`,
        run: true,
        tip: "Make sure the condition becomes false, or the loop never stops.",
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
        what: "A reusable block of code. You write it once and call it whenever you need it.",
        use: "Any task you repeat: greeting a user, calculating a total, validating a form.",
        code: `function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Ali"));
console.log(greet("Sara"));`,
        run: true,
        tip: "return sends a value back to the place where the function was called.",
      },
      {
        tag: "=>",
        name: "Arrow Function",
        what: "A shorter way to write a function.",
        use: "Short callbacks inside map, filter and event listeners.",
        code: `const add = (a, b) => a + b;
const double = (n) => n * 2;
console.log(add(2, 3));
console.log(double(7));`,
        run: true,
        tip: "With one line of code you can skip the curly braces and the return word.",
      },
      {
        tag: "default value",
        name: "Default Parameters",
        what: "Gives a parameter a value that is used when nothing is passed in.",
        use: "Optional settings, like a default name or a default size.",
        code: `function welcome(name = "Guest") {
  return "Welcome, " + name;
}
console.log(welcome());
console.log(welcome("Sara"));`,
        run: true,
      },
      {
        tag: "scope",
        name: "Scope",
        what: "Where a variable can be used. A variable made inside a function stays inside it.",
        use: "Keeping your data safe and avoiding mix-ups between variables.",
        code: `let outside = "I am global";
function show() {
  let inside = "I am local";
  console.log(outside);
  console.log(inside);
}
show();
console.log(typeof inside);`,
        run: true,
        tip: "typeof inside is undefined because it only exists inside the function.",
      },
    ],
  },

  {
    id: "data",
    title: "Arrays & Objects",
    tags: [
      {
        tag: "[ ]",
        name: "Array",
        what: "An ordered list of values. Counting starts at 0.",
        use: "Lists of products, users, tasks and messages.",
        code: `const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[0]);
console.log(fruits.length);
console.log(fruits);`,
        run: true,
        tip: "The first item is at position 0, not 1.",
      },
      {
        tag: "push / pop",
        name: "Add and Remove Items",
        what: "push adds an item to the end of an array. pop removes the last item.",
        use: "Adding a task to a todo list or removing the last item.",
        code: `const list = ["HTML", "CSS"];
list.push("JavaScript");
console.log(list);
list.pop();
console.log(list);`,
        run: true,
      },
      {
        tag: "forEach",
        name: "Loop Over an Array",
        what: "Runs a function once for every item in an array.",
        use: "Showing every item of a list.",
        code: `const topics = ["HTML", "CSS", "JS"];
topics.forEach(function (item, index) {
  console.log((index + 1) + ". " + item);
});`,
        run: true,
      },
      {
        tag: "map",
        name: "Map",
        what: "Creates a new array by changing every item of an old array.",
        use: "Turning a list of prices into a list with tax added, or data into HTML.",
        code: `const nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2);
console.log(doubled);
console.log(nums);`,
        run: true,
        tip: "map does not change the original array. It returns a new one.",
      },
      {
        tag: "filter",
        name: "Filter",
        what: "Creates a new array with only the items that pass a test.",
        use: "Search results, category filters and removing items.",
        code: `const ages = [12, 18, 25, 9];
const adults = ages.filter((a) => a >= 18);
console.log(adults);`,
        run: true,
      },
      {
        tag: "{ }",
        name: "Object",
        what: "A group of named values called properties.",
        use: "Describing one thing, like a user, a product or a post.",
        code: `const user = { name: "Ali", age: 20 };
console.log(user.name);
user.age = 21;
console.log(user.age);
console.log(user);`,
        run: true,
        tip: "Use a dot to read a property: user.name.",
      },
      {
        tag: "JSON",
        name: "JSON",
        what: "A text format for sending data. stringify turns an object into text and parse turns it back.",
        use: "Saving data in localStorage and talking to servers.",
        code: `const user = { name: "Ali", age: 20 };
const text = JSON.stringify(user);
console.log(text);
const back = JSON.parse(text);
console.log(back.name);`,
        run: true,
      },
    ],
  },

  {
    id: "dom",
    title: "The DOM",
    tags: [
      {
        tag: "getElementById",
        name: "Change the Page",
        what: "Finds an element on the page so JavaScript can change its text and style.",
        use: "Updating a title, a price or a message without reloading.",
        html: `<h2 id="title">Old title</h2>`,
        code: `const title = document.getElementById("title");
title.textContent = "New title from JavaScript";
title.style.color = "orange";`,
        run: true,
        tip: "textContent changes the text. style changes the CSS of that element.",
      },
      {
        tag: "addEventListener",
        name: "Click Events",
        what: "Runs a function when the user does something, like a click.",
        use: "Buttons, menus, toggles and every interactive part of a website.",
        html: `<button id="btn">Click me</button>
<p id="msg">Waiting...</p>`,
        code: `const btn = document.getElementById("btn");
const msg = document.getElementById("msg");
btn.addEventListener("click", function () {
  msg.textContent = "Button clicked!";
});`,
        run: true,
        tip: "Click the button in the Output box to test it.",
      },
      {
        tag: ".value",
        name: "Read an Input",
        what: "Reads what the user has typed into an input field.",
        use: "Search boxes, login forms and calculators.",
        html: `<input id="nameInput" placeholder="Type your name" />
<button id="go">Greet</button>
<p id="result"></p>`,
        code: `const nameInput = document.getElementById("nameInput");
const go = document.getElementById("go");
const result = document.getElementById("result");
go.addEventListener("click", function () {
  result.textContent = "Hello, " + nameInput.value + "!";
});`,
        run: true,
      },
      {
        tag: "createElement",
        name: "Create Elements",
        what: "Makes a brand new HTML element with JavaScript and adds it to the page.",
        use: "Building lists, cards and todo items from data.",
        html: `<ul id="list"></ul>`,
        code: `const list = document.getElementById("list");
const items = ["HTML", "CSS", "JavaScript"];
items.forEach(function (item) {
  const li = document.createElement("li");
  li.textContent = item;
  list.appendChild(li);
});`,
        run: true,
      },
      {
        tag: "classList",
        name: "Toggle a Class",
        what: "Adds or removes a CSS class from an element.",
        use: "Dark mode, open and close menus and highlighted items.",
        html: `<style>.active { background: orange; color: black; padding: 10px; }</style>
<p id="box">Click the button</p>
<button id="toggle">Toggle</button>`,
        code: `const box = document.getElementById("box");
const toggle = document.getElementById("toggle");
toggle.addEventListener("click", function () {
  box.classList.toggle("active");
});`,
        run: true,
        tip: "toggle adds the class if it is missing and removes it if it is there.",
      },
    ],
  },

  {
    id: "async",
    title: "Async & Data",
    tags: [
      {
        tag: "setTimeout",
        name: "Timer",
        what: "Runs a function once after a delay in milliseconds.",
        use: "Hiding messages after a few seconds and delaying actions.",
        code: `console.log("Start");
setTimeout(function () {
  console.log("After 1 second");
}, 1000);
console.log("End");`,
        run: true,
        tip: "Notice that End prints before the timer finishes. JavaScript does not wait.",
      },
      {
        tag: "Promise",
        name: "Promise",
        what: "An object that stands for a value that will arrive later.",
        use: "Waiting for data from a server or a file.",
        code: `const wait = new Promise(function (resolve) {
  setTimeout(function () {
    resolve("Done!");
  }, 500);
});
wait.then(function (msg) {
  console.log(msg);
});`,
        run: true,
      },
      {
        tag: "async / await",
        name: "Async and Await",
        what: "A cleaner way to write code that waits for a promise.",
        use: "Loading data step by step without messy callbacks.",
        code: `const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  console.log("Loading...");
  await delay(500);
  console.log("Finished!");
}
run();`,
        run: true,
        tip: "await can only be used inside a function marked async.",
      },
      {
        tag: "fetch",
        name: "Fetch Data",
        what: "Gets data from the internet. Here it loads the real weather of Lahore.",
        use: "Weather apps, product lists and every app that talks to a server.",
        code: `const url = "https://api.open-meteo.com/v1/forecast?latitude=31.55&longitude=74.34&current_weather=true";

async function getWeather() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log("Temperature: " + data.current_weather.temperature + " C");
  } catch (err) {
    console.log("Error: " + err.message);
  }
}
getWeather();`,
        run: true,
        tip: "This needs an internet connection. try and catch handle errors safely.",
      },
    ],
  },
];

export const mistakes = [
  "Using = (assign) instead of === (compare) inside an if condition.",
  "Forgetting that array counting starts at 0, not 1.",
  "Calling a function without the brackets, like greet instead of greet().",
  "Using a variable before it is declared, or outside its scope.",
  "Changing a const variable, which causes an error.",
  "Running a script before the HTML element exists. Put the script at the end of the body or use defer.",
  "Forgetting await, so you get a Promise instead of the real data.",
];

export const practice = [
  "Write a function that takes two numbers and returns the bigger one.",
  "Print the numbers 1 to 10 using a for loop, then only the even ones.",
  "Use filter and map on an array of prices to find the ones under 100 and add 10 percent tax.",
  "Build a button that counts how many times it was clicked and shows the number on the page.",
  "Fetch the weather for your city and show the temperature on the page.",
];
