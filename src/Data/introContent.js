// Introduction pages. One entry per guide (keyed by the guide id).
// Section fields: heading, text (array), list, steps, table {head, rows}, code {lang, text, try}

export default {
  html: {
    title: "HTML Introduction",
    lead: "HTML is the first thing every web developer learns. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is HTML?",
        text: [
          "HTML stands for HyperText Markup Language. It is the standard language used to build the structure of every web page.",
          "It is a markup language, not a programming language. It does not calculate or make decisions. It simply labels content: this is a heading, this is a paragraph, this is an image, this is a link.",
        ],
      },
      {
        heading: "What HTML is used for",
        list: [
          "Adding headings, paragraphs and text to a page",
          "Showing images, videos and audio",
          "Creating links between pages",
          "Building lists and tables",
          "Making forms: login, signup, search and contact forms",
          "Giving the page a clear structure that search engines and screen readers understand",
        ],
      },
      {
        heading: "How a browser reads HTML",
        steps: [
          "You type an address or click a link, and the browser asks a server for the page.",
          "The server sends back an HTML file.",
          "The browser reads the file from top to bottom and builds the structure of the page.",
          "It loads everything the file mentions: CSS files, images, fonts and scripts.",
          "It paints the finished page on your screen.",
        ],
      },
      {
        heading: "A tiny history",
        list: [
          "HTML was created by Tim Berners-Lee in the early 1990s as part of the World Wide Web.",
          "Through the 1990s and 2000s it grew through several versions.",
          "HTML5 became an official W3C recommendation in 2014. It added video, audio and meaningful tags like header, nav and footer.",
          "Today HTML is maintained as a Living Standard that is updated continuously.",
        ],
      },
      {
        heading: "Your first HTML page",
        text: [
          "Every HTML page has the same basic shape. Press Try it Yourself to change it and see the result.",
        ],
        code: {
          lang: "HTML",
          try: true,
          text: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>My First Heading</h1>
  <p>My first paragraph.</p>
</body>
</html>`,
        },
      },
      {
        heading: "Anatomy of an element",
        text: [
          "Most HTML elements follow the same pattern. Look at this paragraph:",
        ],
        code: { lang: "HTML", text: `<p class="intro">Hello, world!</p>` },
        table: {
          head: ["Part", "In the example", "Meaning"],
          rows: [
            ["Opening tag", "<p>", "Starts the element"],
            [
              "Attribute",
              'class="intro"',
              'Extra information, written as name="value"',
            ],
            ["Content", "Hello, world!", "What the visitor sees"],
            ["Closing tag", "</p>", "Ends the element (has a slash)"],
          ],
        },
      },
      {
        heading: "Tags, elements and attributes",
        list: [
          "A tag is the word inside angle brackets, like <p> or </p>.",
          "An element is the opening tag, the content and the closing tag together.",
          "An attribute gives an element extra information, like href on a link or src on an image.",
          "Some elements are empty and have no closing tag, for example <br>, <hr>, <img> and <input>.",
          "Elements can sit inside other elements. This is called nesting, and it must be closed in the right order.",
        ],
      },
      {
        heading: "HTML, CSS and JavaScript",
        text: ["A web page is built from three languages that work together."],
        table: {
          head: ["Language", "Job", "Think of it as"],
          rows: [
            ["HTML", "Structure and content", "The skeleton of a house"],
            [
              "CSS",
              "Colors, fonts, spacing and layout",
              "The paint and decoration",
            ],
            [
              "JavaScript",
              "Behavior and interaction",
              "The electricity and switches",
            ],
          ],
        },
      },
      {
        heading: "Tools you need",
        list: [
          "A code editor, for example Visual Studio Code (free).",
          "A web browser, for example Chrome.",
          "Optional: the Live Server extension in VS Code, which refreshes the page every time you save.",
          "Browser DevTools (press F12) to inspect any page and see its HTML.",
        ],
      },
      {
        heading: "Rules to remember",
        list: [
          "Write tags in lowercase.",
          "Close every element that needs closing.",
          "Close nested elements in the reverse order you opened them.",
          "Put attribute values in quotes.",
          "Indent nested code so it is easy to read.",
          "Use one h1 per page and add alt text to every image.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a tag from the list on the left.",
          "Read what it does, its example, attributes and rules.",
          "Press Try it Yourself, change the code in the new tab and press Run.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Use Next to move to the following tag.",
        ],
      },
    ],
  },

  css: {
    title: "CSS Introduction",
    lead: "CSS is what makes a web page look good. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is CSS?",
        text: [
          "CSS stands for Cascading Style Sheets. It is the language that controls how HTML elements look on the screen.",
          "HTML builds the structure of a page. CSS decides the colors, fonts, spacing, size and position of everything on it.",
        ],
      },
      {
        heading: "What CSS is used for",
        list: [
          "Changing colors, fonts and text size",
          "Adding space inside and around elements",
          "Building layouts with Flexbox and Grid",
          "Adding borders, rounded corners and shadows",
          "Making smooth hover effects and animations",
          "Making a website look good on phones, tablets and computers",
        ],
      },
      {
        heading: "How a CSS rule works",
        text: [
          "A CSS rule has a selector and a block of properties. The selector chooses the element and each property changes one thing about it.",
        ],
        code: {
          lang: "CSS",
          text: `h1 {
  color: orange;
  font-size: 32px;
}`,
        },
        table: {
          head: ["Part", "In the example", "Meaning"],
          rows: [
            ["Selector", "h1", "Chooses which elements to style"],
            ["Property", "color", "What you want to change"],
            ["Value", "orange", "What you want to change it to"],
            [
              "Declaration",
              "color: orange;",
              "One property and its value, ending with a semicolon",
            ],
          ],
        },
      },
      {
        heading: "3 ways to add CSS",
        steps: [
          "External file: write CSS in style.css and connect it with a link tag. This is the best way.",
          "Internal: put a style tag inside the head of your HTML page.",
          "Inline: use the style attribute on a single element. Use this only for quick tests.",
        ],
      },
      {
        heading: "Your first CSS",
        text: [
          "Press Try it Yourself to change the code and see how the page changes.",
        ],
        code: {
          lang: "HTML",
          try: true,
          text: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #111; color: white; text-align: center; }
    h1 { color: orange; }
    p { font-size: 20px; }
  </style>
</head>
<body>
  <h1>Hello, CSS!</h1>
  <p>This page is styled with CSS.</p>
</body>
</html>`,
        },
      },
      {
        heading: "What does Cascading mean?",
        list: [
          "Many rules can apply to the same element.",
          "When rules clash, CSS decides which one wins.",
          "A more specific selector wins over a less specific one: an id beats a class, and a class beats a tag.",
          "If two rules are equally specific, the one written last wins.",
          "Some properties, like color and font, are passed down from a parent to its children. This is called inheritance.",
        ],
      },
      {
        heading: "Units you will use",
        table: {
          head: ["Unit", "Meaning", "Good for"],
          rows: [
            ["px", "Fixed pixels", "Borders and small details"],
            ["rem", "Relative to the page font size", "Font sizes and spacing"],
            ["%", "Percent of the parent", "Widths and flexible layouts"],
            [
              "vh / vw",
              "Percent of the screen height or width",
              "Full screen sections",
            ],
          ],
        },
      },
      {
        heading: "Rules to remember",
        list: [
          "End every declaration with a semicolon.",
          "Close every rule with a curly brace.",
          "A class selector starts with a dot and an id selector starts with a hash.",
          "Keep your CSS in a separate file whenever you can.",
          "Use classes for styling and keep ids for unique elements.",
          "Test your page by making the browser window smaller.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a property from the list on the left.",
          "Read what it does and look at its example and result.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build real things.",
        ],
      },
    ],
  },

  javascript: {
    title: "JavaScript Introduction",
    lead: "JavaScript makes web pages interactive. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is JavaScript?",
        text: [
          "JavaScript is a programming language that runs in the browser. It lets a page react to clicks, typing, timers and data.",
          "Unlike HTML and CSS, JavaScript can make decisions, repeat actions and store information.",
        ],
      },
      {
        heading: "What JavaScript is used for",
        list: [
          "Reacting to button clicks and key presses",
          "Changing the content and style of a page without reloading",
          "Checking form input before it is sent",
          "Loading data from the internet with fetch",
          "Building apps, games and animations",
          "Running on servers too, with Node.js",
        ],
      },
      {
        heading: "How JavaScript runs",
        steps: [
          "The browser loads the HTML page.",
          "It finds your script tag and downloads the JavaScript file.",
          "The code runs from top to bottom, one line at a time.",
          "Event listeners wait for the user to click, type or scroll.",
          "When an event happens, the matching function runs and can change the page.",
        ],
      },
      {
        heading: "Your first JavaScript",
        text: [
          "Use console.log to print a message. The output appears in the browser console or in the output box. Press Try it Yourself to change it.",
        ],
        code: {
          lang: "JavaScript",
          try: true,
          text: `let name = "DevDash";
console.log("Hello, " + name + "!");
console.log(2 + 3);`,
        },
      },
      {
        heading: "Variables and data types",
        text: ["A variable is a named box that stores a value."],
        table: {
          head: ["Type", "Example", "Meaning"],
          rows: [
            ["String", '"Hello"', "Text"],
            ["Number", "42", "Whole or decimal numbers"],
            ["Boolean", "true", "Yes or no"],
            ["Array", "[1, 2, 3]", "An ordered list of values"],
            ["Object", "{ name: 'Ali' }", "A group of named values"],
          ],
        },
      },
      {
        heading: "let, const and var",
        list: [
          "const is for values that never change. Use it by default.",
          "let is for values that will change later.",
          "var is the old way. Avoid it in new code.",
        ],
      },
      {
        heading: "HTML, CSS and JavaScript",
        table: {
          head: ["Language", "Job", "Think of it as"],
          rows: [
            ["HTML", "Structure and content", "The skeleton of a house"],
            ["CSS", "Colors, fonts and layout", "The paint and decoration"],
            [
              "JavaScript",
              "Behavior and interaction",
              "The electricity and switches",
            ],
          ],
        },
      },
      {
        heading: "Rules to remember",
        list: [
          "JavaScript is case sensitive: name and Name are different.",
          "End statements with a semicolon.",
          "Use const by default and let only when the value must change.",
          "Give variables and functions clear names.",
          "Check the browser console (F12) when something does not work.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a topic from the list on the left.",
          "Read what it does and look at its example and output.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build real things.",
        ],
      },
    ],
  },

  node: {
    title: "Node.js Introduction",
    lead: "Node.js lets you run JavaScript outside the browser. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is Node.js?",
        text: [
          "Node.js is a runtime that runs JavaScript on your computer or on a server, not only inside a browser.",
          "It uses the same fast engine as Google Chrome. This means you can use one language, JavaScript, for both the front end and the back end of a website.",
        ],
      },
      {
        heading: "What Node.js is used for",
        list: [
          "Building web servers and REST APIs",
          "Reading, writing and organizing files",
          "Command line tools and scripts",
          "Real time apps like chat and live notifications",
          "Connecting a website to a database",
          "Running the build tools behind React and other frameworks",
        ],
      },
      {
        heading: "How Node.js works",
        steps: [
          "You write JavaScript in a file, for example app.js.",
          "You run it in the terminal with node app.js.",
          "Node reads the file and runs the code from top to bottom.",
          "Slow tasks like reading files or calling a database run in the background.",
          "When a slow task finishes, Node runs the code that was waiting for it.",
        ],
      },
      {
        heading: "Your first Node.js file",
        text: [
          "Create a file called app.js, write this code and run it in your terminal with node app.js.",
        ],
        code: {
          lang: "Node.js",
          text: `const name = "DevDash";
console.log("Hello from " + name + "!");`,
        },
      },
      {
        heading: "Node.js and the browser",
        table: {
          head: ["", "Browser JavaScript", "Node.js"],
          rows: [
            ["Runs on", "The visitor's browser", "Your computer or a server"],
            ["Can use", "document, window, the DOM", "fs, http, path, process"],
            [
              "Used for",
              "Buttons, pages and animations",
              "Servers, files and databases",
            ],
          ],
        },
      },
      {
        heading: "Tools you need",
        list: [
          "Node.js, downloaded from nodejs.org. Choose the LTS version.",
          "A code editor, for example Visual Studio Code.",
          "A terminal. VS Code has one built in: press Ctrl and the backtick key.",
          "npm, which comes with Node.js and installs packages.",
          "Run node -v and npm -v to check that both are installed.",
        ],
      },
      {
        heading: "Rules to remember",
        list: [
          "Always run node from your project folder.",
          "Do not upload node_modules or your .env file to GitHub.",
          "Handle errors with try and catch so one problem does not crash the server.",
          "Use environment variables for secrets and settings.",
          "Use nodemon while developing so the server restarts by itself.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a topic from the list on the left.",
          "Read what it does and look at the code and the terminal output.",
          "Try the code on your own computer with node app.js.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build real things.",
        ],
      },
    ],
  },
  express: {
    title: "Express Introduction",
    lead: "Express is the most popular framework for building servers with Node.js. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is Express?",
        text: [
          "Express is a small, fast framework that runs on top of Node.js. It makes it easy to build websites and APIs.",
          "With plain Node.js you write a lot of code to handle each address. With Express you write one short line per route.",
        ],
      },
      {
        heading: "What Express is used for",
        list: [
          "Building REST APIs for React and mobile apps",
          "Making websites that send HTML pages",
          "Handling login, signup and forms",
          "Connecting an app to a database like MongoDB or MySQL",
          "Serving files like images, CSS and a React build",
          "Adding security checks before a page is shown",
        ],
      },
      {
        heading: "How a request travels",
        steps: [
          "The browser or app sends a request to your server, for example GET /users/5.",
          "Express runs your middleware functions one by one, from top to bottom.",
          "Express finds the route that matches the method and the address.",
          "Your route function reads the request and prepares an answer.",
          "The server sends the response back with res.send or res.json.",
        ],
      },
      {
        heading: "Your first Express server",
        text: [
          "Install Express with npm install express, save this as app.js and run it with node app.js.",
        ],
        code: {
          lang: "Node.js",
          text: `const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000);`,
        },
      },
      {
        heading: "The main ideas",
        table: {
          head: ["Idea", "Meaning", "Example"],
          rows: [
            [
              "Route",
              "An address and a method with a function",
              'app.get("/about", ...)',
            ],
            [
              "Request (req)",
              "Everything the client sent",
              "req.params, req.query, req.body",
            ],
            [
              "Response (res)",
              "What you send back",
              "res.send(...), res.json(...)",
            ],
            [
              "Middleware",
              "A function that runs before the routes",
              "app.use(express.json())",
            ],
            ["Router", "A group of routes in its own file", "express.Router()"],
          ],
        },
      },
      {
        heading: "HTTP methods",
        table: {
          head: ["Method", "Job", "Example"],
          rows: [
            ["GET", "Read data", "Show all products"],
            ["POST", "Create new data", "Sign up a new user"],
            ["PUT", "Update existing data", "Edit a profile"],
            ["DELETE", "Remove data", "Delete a comment"],
          ],
        },
      },
      {
        heading: "Tools you need",
        list: [
          "Node.js installed on your computer.",
          "A code editor, for example Visual Studio Code.",
          "A terminal to run node and npm commands.",
          "The Thunder Client extension in VS Code, or Postman, to test your API.",
          "nodemon to restart the server automatically while you code.",
        ],
      },
      {
        heading: "Rules to remember",
        list: [
          "Put app.use(express.json()) above your routes.",
          "Put the 404 handler and the error handler last.",
          "Always send exactly one response for each request.",
          "Use the right status code: 200, 201, 400, 404 or 500.",
          "Never trust the data from the client. Validate it first.",
          "Keep secrets in a .env file and out of GitHub.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a topic from the list on the left.",
          "Read what it does and look at the code and the terminal output.",
          "Try the code on your own computer and test it in the browser or Thunder Client.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build a real API.",
        ],
      },
    ],
  },
  mongodb: {
    title: "MongoDB Introduction",
    lead: "MongoDB is a popular database that stores data as flexible documents. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is MongoDB?",
        text: [
          "MongoDB is a NoSQL database. Instead of tables with rows and columns, it stores data as documents that look like JavaScript objects.",
          "Because the data already looks like JavaScript, it works very naturally with Node.js, Express and React. This is why it is the M in the MERN stack.",
        ],
      },
      {
        heading: "What MongoDB is used for",
        list: [
          "Saving users, products, posts and orders for a website",
          "Apps where the shape of the data changes often",
          "Storing lists and nested data inside one document",
          "Handling large amounts of data and many visitors",
          "Real time apps like chat and notifications",
          "The back end of almost every MERN stack project",
        ],
      },
      {
        heading: "How the data is organized",
        steps: [
          "A database holds all the data of one project, for example devdash.",
          "A database contains collections, for example users, posts and orders.",
          "A collection contains documents. Each document is one record.",
          "A document is made of fields, like name, email and age.",
          "Every document gets a unique _id so you can find it again.",
        ],
      },
      {
        heading: "Your first document",
        text: [
          "A document looks like a JavaScript object. This is what one user looks like inside the users collection.",
        ],
        code: {
          lang: "MongoDB",
          text: `{
  "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
  "name": "Ali",
  "email": "ali@mail.com",
  "skills": ["HTML", "CSS", "JavaScript"]
}`,
        },
      },
      {
        heading: "MongoDB and SQL words",
        table: {
          head: ["SQL (MySQL)", "MongoDB", "Meaning"],
          rows: [
            ["Database", "Database", "All the data of one project"],
            ["Table", "Collection", "A group of similar records"],
            ["Row", "Document", "One record"],
            ["Column", "Field", "One piece of information"],
          ],
        },
      },
      {
        heading: "The four main actions (CRUD)",
        table: {
          head: ["Action", "Command", "Example"],
          rows: [
            ["Create", "insertOne", "Add a new user"],
            ["Read", "find", "Show all users from Lahore"],
            ["Update", "updateOne", "Change a user's city"],
            ["Delete", "deleteOne", "Remove a user"],
          ],
        },
      },
      {
        heading: "Tools you need",
        list: [
          "MongoDB Community Server installed on your computer, or a free MongoDB Atlas cloud database.",
          "mongosh, the shell, to type commands.",
          "MongoDB Compass, a free app that shows your data visually.",
          "Node.js and the mongoose package to connect from your code.",
          "A code editor such as Visual Studio Code.",
        ],
      },
      {
        heading: "Rules to remember",
        list: [
          "Field names and values are case sensitive.",
          "Always use $set when you update, or the whole document may be replaced.",
          "Be very careful with deleteMany and an empty filter.",
          "Keep your connection string and password in a .env file.",
          "Add an index to fields that you search often.",
          "Take a backup before making big changes.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a topic from the list on the left.",
          "Read what it does and look at the code and the terminal output.",
          "Try the commands on your own computer in mongosh or in Compass.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build a real database.",
        ],
      },
    ],
  },
  react: {
    title: "React Introduction",
    lead: "React is a JavaScript library for building user interfaces. This page explains what it is, how it works and the words you will meet in every lesson.",
    sections: [
      {
        heading: "What is React?",
        text: [
          "React is a JavaScript library made by Meta for building fast, interactive user interfaces.",
          "You build a page from small, reusable pieces called components, and React updates the screen for you when your data changes.",
        ],
      },
      {
        heading: "What React is used for",
        list: [
          "Single page apps that feel fast because the page never fully reloads",
          "Dashboards, social media feeds and online stores",
          "Reusable parts like buttons, cards and navbars",
          "Apps that show live data and update instantly",
          "Mobile apps too, with React Native",
        ],
      },
      {
        heading: "How React works",
        steps: [
          "You write components as JavaScript functions that return JSX.",
          "JSX looks like HTML, but it lives inside your JavaScript.",
          "Each component can hold its own data, called state.",
          "When state changes, React re-renders only the parts that changed.",
          "The result is shown inside one root element in your HTML page.",
        ],
      },
      {
        heading: "Your first component",
        text: [
          "A component is a function that starts with a capital letter and returns JSX. Press Try it Yourself to change it.",
        ],
        code: {
          lang: "React (JSX)",
          try: true,
          text: `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>This is my first component.</p>
    </div>
  );
}`,
        },
      },
      {
        heading: "Core ideas",
        table: {
          head: ["Idea", "Meaning", "Example"],
          rows: [
            ["Component", "A reusable piece of UI", "<Button />"],
            ["JSX", "HTML-like syntax inside JavaScript", "<h1>Hello</h1>"],
            ["Props", "Data passed into a component", '<Card title="Hi" />'],
            ["State", "Data a component remembers", "useState(0)"],
            [
              "Hook",
              "A function that adds features to components",
              "useEffect(...)",
            ],
          ],
        },
      },
      {
        heading: "Rules to remember",
        list: [
          "Component names must start with a capital letter.",
          "A component must return one parent element.",
          "Use className instead of class in JSX.",
          "Never change state directly. Always use the setter function.",
          "Give every item in a list a unique key.",
          "Call hooks only at the top level of a component.",
        ],
      },
      {
        heading: "How to use this guide",
        steps: [
          "Pick a topic from the list on the left.",
          "Read what it does and look at its example and output.",
          "Type the full code in the Practice box. The lesson is marked as learned automatically.",
          "Finish the Practice Tasks at the end to build real things.",
        ],
      },
    ],
  },
};
