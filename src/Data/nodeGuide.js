export const starter = `// app.js
console.log("Hello from Node.js!");

// In the terminal (inside the same folder):
// node app.js`;

export const categories = [
    {
        id: "start",
        title: "Getting Started",
        tags: [
            {
                tag: "node app.js",
                name: "Run a File",
                what: "Node.js runs JavaScript outside the browser. Write code in a file and run it with the node command.",
                use: "Scripts, tools, servers and APIs.",
                code: `// app.js
const name = "DevDash";
console.log("Hello from " + name + "!");
console.log(2 + 3);`,
                out: `$ node app.js
Hello from DevDash!
5`,
                tip: "There is no document or window in Node. It has its own tools like fs, path and process.",
            },
            {
                tag: "node -v",
                name: "Check & REPL",
                what: "Check that Node and npm are installed. Typing just node opens an interactive mode where you can test code.",
                use: "Quick tests and checking your setup.",
                lang: "Terminal",
                code: `node -v
npm -v

node
> 2 + 3
5
> .exit`,
                tip: "Always install the LTS version from nodejs.org.",
            },
            {
                tag: "npm",
                name: "Packages",
                what: "npm downloads ready-made packages. npm init creates package.json, and npm install adds a package to the node_modules folder.",
                use: "Using libraries like express, dotenv and mongoose instead of writing everything yourself.",
                lang: "Terminal",
                code: `npm init -y
npm install express
npm install -D nodemon`,
                out: `package.json created
node_modules/ folder created
package-lock.json created`,
                tip: "-D means dev dependency (only needed while developing). Never upload node_modules to GitHub.",
            },
            {
                tag: "package.json",
                name: "Scripts",
                what: "package.json describes your project. The scripts section lets you create short commands like npm run dev.",
                use: "Starting your server the same way every time.",
                lang: "JSON",
                code: `{
  "name": "my-api",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.19.0"
  }
}`,
                tip: "nodemon restarts the server when you save. Node 18+ also has: node --watch server.js",
            },
        ],
    },

    {
        id: "core",
        title: "Core Modules",
        tags: [
            {
                tag: "path",
                name: "Path",
                what: "Builds and reads file paths that work on every operating system.",
                use: "Reading files and serving static folders safely.",
                code: `const path = require("path");

const file = path.join("src", "data", "users.json");
console.log(file);
console.log(path.basename(file));
console.log(path.extname(file));
console.log(__dirname);`,
                out: `src/data/users.json
users.json
.json
/home/ali/my-app`,
                tip: "__dirname is the folder of the current file. Your real path will be different.",
            },
            {
                tag: "fs",
                name: "File System",
                what: "Read, write and append files on your computer.",
                use: "Saving data, logs and reading config files.",
                code: `const fs = require("fs");

fs.writeFileSync("note.txt", "Learn Node.js");
const text = fs.readFileSync("note.txt", "utf8");
console.log(text);

fs.appendFileSync("note.txt", "\\nPractice daily");
console.log(fs.existsSync("note.txt"));`,
                out: `Learn Node.js
true`,
                tip: "The Sync versions block everything. They are fine for scripts, but use fs/promises inside servers.",
            },
            {
                tag: "events",
                name: "Events",
                what: "EventEmitter lets one part of your code announce something and another part react to it.",
                use: "Sending an email after signup, logging and chat systems.",
                code: `const EventEmitter = require("events");
const bus = new EventEmitter();

bus.on("signup", (name) => {
  console.log("Welcome email sent to " + name);
});

bus.emit("signup", "Ali");`,
                out: `Welcome email sent to Ali`,
            },
            {
                tag: "http",
                name: "Your First Server",
                what: "The built-in http module can create a web server in a few lines. Express is built on top of it.",
                use: "Understanding how servers work before using Express.",
                code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from a Node server!");
});

server.listen(3000, () => console.log("Open http://localhost:3000"));`,
                out: `Open http://localhost:3000
(the browser shows: Hello from a Node server!)`,
                tip: "Stop a running server with Ctrl + C.",
            },
        ],
    },

    {
        id: "modules",
        title: "Modules & Process",
        tags: [
            {
                tag: "require / module.exports",
                name: "CommonJS Modules",
                what: "Split your code into files. Export what you want to share and require it in another file.",
                use: "Keeping a project organised.",
                code: `// math.js
const add = (a, b) => a + b;
module.exports = { add };

// app.js
const { add } = require("./math");
console.log(add(2, 3));`,
                out: `5`,
            },
            {
                tag: "import / export",
                name: "ES Modules",
                what: "The modern import/export syntax, same as in React. Turn it on with \"type\": \"module\" in package.json.",
                use: "Writing Node code in the same style as your frontend code.",
                code: `// package.json must contain:  "type": "module"

// math.js
export const add = (a, b) => a + b;

// app.js
import { add } from "./math.js";
console.log(add(2, 3));`,
                out: `5`,
                tip: "With ES Modules you must write the file extension: ./math.js",
            },
            {
                tag: "process",
                name: "Arguments & Environment",
                what: "process gives information about the running program: command line arguments, environment variables and more.",
                use: "Reading settings like PORT and NODE_ENV.",
                code: `// run:  node app.js hello
console.log(process.argv[2]);
console.log(process.env.NODE_ENV || "development");
console.log(process.platform);`,
                out: `hello
development
win32`,
                tip: "win32 means Windows. Linux shows linux and Mac shows darwin.",
            },
        ],
    },

    {
        id: "async",
        title: "Async in Node",
        tags: [
            {
                tag: "setTimeout",
                name: "Non-blocking Code",
                what: "Node does not wait. Slow tasks (files, timers, network) run in the background and their code runs later.",
                use: "Understanding why callbacks and async/await exist.",
                code: `console.log("1. Start");

setTimeout(() => {
  console.log("3. Timer done");
}, 1000);

console.log("2. End of file");`,
                out: `1. Start
2. End of file
3. Timer done`,
            },
            {
                tag: "fs/promises + await",
                name: "Async / Await",
                what: "Use the promise version of fs with async/await. It reads like normal code and try/catch handles errors.",
                use: "Almost every real Node.js function: files, databases, APIs.",
                code: `const fs = require("fs/promises");

async function main() {
  try {
    await fs.writeFile("data.json", JSON.stringify({ name: "Ali" }));
    const text = await fs.readFile("data.json", "utf8");
    console.log(JSON.parse(text).name);
  } catch (err) {
    console.log("Failed: " + err.message);
  }
}

main();`,
                out: `Ali`,
            },
        ],
    },

    {
        id: "express",
        title: "Express Server",
        tags: [
            {
                tag: "express()",
                name: "Hello Express",
                what: "Express is the most popular Node.js framework. It makes servers and APIs short and easy.",
                use: "Building websites and REST APIs.",
                code: `// npm install express
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => console.log("Server running on port 3000"));`,
                out: `Server running on port 3000
(open http://localhost:3000 in your browser)`,
            },
            {
                tag: "req.params / req.query",
                name: "Routes & Parameters",
                what: "A route connects a URL to a function. :id is a parameter and ?q= is a query string.",
                use: "Pages like /users/5 and searches like /search?q=js.",
                code: `app.get("/users/:id", (req, res) => {
  res.send("User id: " + req.params.id);
});

app.get("/search", (req, res) => {
  res.send("You searched for: " + req.query.q);
});`,
                out: `GET /users/5      ->  User id: 5
GET /search?q=js  ->  You searched for: js`,
            },
            {
                tag: "app.use()",
                name: "Middleware",
                what: "Middleware runs between the request and the response. Call next() to continue to the next step.",
                use: "Logging, checking login and parsing data.",
                code: `app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
});`,
                out: `GET /
GET /users/5
POST /login`,
                tip: "Put middleware above your routes. Order matters in Express.",
            },
            {
                tag: "express.json()",
                name: "Receive JSON",
                what: "express.json() reads JSON sent by the frontend and puts it in req.body. res.json() sends JSON back.",
                use: "Login, signup and every form that sends data.",
                code: `app.use(express.json());

app.post("/login", (req, res) => {
  const { email } = req.body;
  res.json({ message: "Welcome " + email });
});`,
                out: `POST /login   body: { "email": "ali@mail.com" }
Response:     { "message": "Welcome ali@mail.com" }`,
            },
            {
                tag: "express.static",
                name: "Static Files",
                what: "Serve a folder of HTML, CSS, images and JavaScript files directly.",
                use: "Hosting a website or a built React app.",
                code: `app.use(express.static("public"));

// public/index.html is now served at
// http://localhost:3000/`,
            },
            {
                tag: "GET POST DELETE",
                name: "Mini REST API",
                what: "A REST API uses GET to read, POST to create, PUT to update and DELETE to remove data.",
                use: "The backend of every todo app, shop and blog.",
                code: `let todos = [{ id: 1, text: "Learn Node" }];

app.get("/todos", (req, res) => res.json(todos));

app.post("/todos", (req, res) => {
  const todo = { id: Date.now(), text: req.body.text };
  todos.push(todo);
  res.status(201).json(todo);
});

app.delete("/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.json({ ok: true });
});`,
                tip: "This data is lost when the server restarts. Real apps store it in a database.",
            },
            {
                tag: "404 + errors",
                name: "Error Handling",
                what: "Add a catch-all route for unknown URLs and an error handler with four parameters. Put both at the very end.",
                use: "Friendly error messages instead of crashes.",
                code: `app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).json({ error: "Something went wrong" });
});`,
            },
        ],
    },

    {
        id: "db",
        title: "Database & Security",
        tags: [
            {
                tag: ".env",
                name: "Environment Variables",
                what: "Keep secrets (passwords, keys, database links) in a .env file, not in your code.",
                use: "Safe settings that change between your computer and the live server.",
                code: `// npm install dotenv
// .env file:
//   PORT=3000
//   DB_URL=mongodb://127.0.0.1:27017/devdash

require("dotenv").config();

const port = process.env.PORT || 3000;
console.log("Port: " + port);`,
                out: `Port: 3000`,
                tip: "Add .env to your .gitignore so secrets never reach GitHub.",
            },
            {
                tag: "mongoose",
                name: "MongoDB with Mongoose",
                what: "Mongoose connects Node to MongoDB. A schema describes your data and a model lets you create and find documents.",
                use: "Saving users, products and posts permanently.",
                code: `// npm install mongoose
const mongoose = require("mongoose");

mongoose.connect(process.env.DB_URL).then(() => console.log("DB connected"));

const User = mongoose.model(
  "User",
  new mongoose.Schema({ name: String, email: String })
);

async function demo() {
  await User.create({ name: "Ali", email: "ali@mail.com" });
  console.log(await User.find());
}

demo();`,
                out: `DB connected
[ { _id: 66f..., name: 'Ali', email: 'ali@mail.com' } ]`,
            },
            {
                tag: "cors",
                name: "Connect React to Node",
                what: "Browsers block requests between different ports by default. The cors package allows your React app to call your API.",
                use: "React on localhost:5173 talking to Express on localhost:3000.",
                code: `// npm install cors
const cors = require("cors");
app.use(cors());

// In React:
// fetch("http://localhost:3000/todos")
//   .then((res) => res.json())
//   .then((data) => console.log(data));`,
            },
            {
                tag: "jsonwebtoken",
                name: "Login with JWT",
                what: "After login, the server gives the user a signed token. The user sends it back with every request to prove who they are.",
                use: "Login systems and protected pages.",
                code: `// npm install jsonwebtoken bcrypt
const jwt = require("jsonwebtoken");

const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET, { expiresIn: "1d" });
const data = jwt.verify(token, process.env.JWT_SECRET);

console.log(data.id);`,
                out: `1`,
                tip: "Never store plain passwords. Hash them with bcrypt before saving.",
            },
            {
                tag: "folders",
                name: "Project Structure",
                what: "Split a growing API into routes, controllers and models so every file has one job.",
                use: "Keeping bigger projects clean and easy to change.",
                lang: "Folders",
                code: `my-api/
  server.js
  .env
  routes/
    todos.js
  controllers/
    todoController.js
  models/
    Todo.js
  middleware/
    auth.js`,
            },
        ],
    },
];

export const mistakes = [
    "Running node from the wrong folder (use cd to enter the project folder first).",
    "Forgetting to restart the server after changing code (use nodemon).",
    "Using document or window in Node. They only exist in the browser.",
    "Forgetting app.use(express.json()), so req.body is undefined.",
    "Sending two responses in one route (only one res.send or res.json per request).",
    "Uploading node_modules or the .env file to GitHub.",
    "Using the blocking Sync functions inside a server.",
    "Forgetting await, so you get a Promise instead of the real data.",
];

export const practice = [
    "Create a script that writes a list of names to a file and reads it back.",
    "Build an Express server with a /hello/:name route.",
    "Make a todo REST API with GET, POST and DELETE, and test it with your React app.",
    "Connect your API to MongoDB so the data stays after a restart.",
];