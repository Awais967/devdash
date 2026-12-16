export const starter = `// app.js
const name = "DevDash";
console.log("Hello from " + name + "!");

// Run it in the terminal:
// node app.js`;

export const categories = [
  {
    id: "basics",
    title: "Basics",
    tags: [
      {
        tag: "node app.js",
        name: "Run a File",
        what: "Node.js runs JavaScript files directly on your computer, outside the browser. You start a file from the terminal.",
        use: "Running scripts, servers and tools written in JavaScript.",
        lang: "Terminal",
        code: `node app.js`,
        noPreview: true,
        out: `Hello from DevDash!`,
        tip: "Run node -v first to check that Node.js is installed.",
      },
      {
        tag: "console.log()",
        name: "Print to Terminal",
        what: "Prints a value in the terminal so you can see what your code is doing.",
        use: "Testing code and finding bugs.",
        lang: "Node.js",
        code: `console.log("Hello from Node!");
console.log(2 + 3);
console.log({ name: "Ali", age: 20 });`,
        noPreview: true,
        out: `Hello from Node!
5
{ name: 'Ali', age: 20 }`,
        tip: "Objects are printed in a readable form in the terminal.",
      },
      {
        tag: "process.argv",
        name: "Command Line Arguments",
        what: "Reads the extra words you type after the file name in the terminal.",
        use: "Command line tools that take a name, a file path or an option.",
        lang: "Node.js",
        code: `// Run: node app.js hello 42
const args = process.argv.slice(2);
console.log(args);`,
        noPreview: true,
        out: `[ 'hello', '42' ]`,
        tip: "The first two items are the Node path and the file path, so we remove them with slice(2).",
      },
      {
        tag: "require / exports",
        name: "Modules (CommonJS)",
        what: "Split your code into files. module.exports shares something and require brings it into another file.",
        use: "Keeping a big project organized into small files.",
        lang: "Node.js",
        code: `// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// app.js
const { add } = require("./math");
console.log(add(2, 3));`,
        noPreview: true,
        out: `5`,
        tip: "Start the path with ./ for your own files, like ./math.",
      },
      {
        tag: "import / export",
        name: "ES Modules",
        what: "The modern way to share code between files. Add type: module to package.json to use it.",
        use: "New projects, and the same style you already use in React.",
        lang: "Node.js",
        code: `// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(4, 6));`,
        noPreview: true,
        out: `10`,
        tip: "With ES modules you must write the file extension, like ./math.js.",
      },
      {
        tag: "process.env",
        name: "Environment Variables",
        what: "Values that come from outside your code, like a port number or a secret key.",
        use: "Keeping passwords and settings out of your source code.",
        lang: "Node.js",
        code: `const port = process.env.PORT || 3000;
console.log("Port: " + port);`,
        noPreview: true,
        out: `Port: 3000`,
        tip: "|| 3000 is the default used when PORT is not set.",
      },
    ],
  },

  {
    id: "modules",
    title: "Built-in Modules",
    tags: [
      {
        tag: "fs.readFileSync",
        name: "Read a File",
        what: "Reads the content of a file from your computer.",
        use: "Loading text files, JSON data and templates.",
        lang: "Node.js",
        code: `const fs = require("fs");
const text = fs.readFileSync("notes.txt", "utf8");
console.log(text);`,
        noPreview: true,
        out: `Learn Node.js today!`,
        tip: "Without the utf8 option you get raw bytes instead of text.",
      },
      {
        tag: "fs.writeFileSync",
        name: "Write a File",
        what: "Creates a file with some text. writeFileSync replaces the old content and appendFileSync adds to the end.",
        use: "Saving logs, reports and data.",
        lang: "Node.js",
        code: `const fs = require("fs");
fs.writeFileSync("hello.txt", "Hello file!");
fs.appendFileSync("hello.txt", " More text.");
console.log("Saved!");`,
        noPreview: true,
        out: `Saved!`,
        tip: "Open hello.txt after running it and you will see: Hello file! More text.",
      },
      {
        tag: "path",
        name: "Path Module",
        what: "Builds and reads file paths in a way that works on Windows, Mac and Linux.",
        use: "Joining folder names and finding a file name or extension.",
        lang: "Node.js",
        code: `const path = require("path");
console.log(path.join("folder", "file.txt"));
console.log(path.basename("/users/ali/photo.png"));
console.log(path.extname("photo.png"));`,
        noPreview: true,
        out: `folder/file.txt
photo.png
.png`,
        tip: "On Windows, path.join uses a backslash instead of a slash.",
      },
      {
        tag: "EventEmitter",
        name: "Events",
        what: "Lets one part of your code announce that something happened, and another part react to it.",
        use: "Chat apps, logging systems and anything driven by events.",
        lang: "Node.js",
        code: `const EventEmitter = require("events");
const bell = new EventEmitter();

bell.on("ring", (name) => {
  console.log(name + " rang the bell");
});

bell.emit("ring", "Ali");`,
        noPreview: true,
        out: `Ali rang the bell`,
        tip: "on listens for an event and emit fires it.",
      },
      {
        tag: "new URL()",
        name: "URL Module",
        what: "Breaks a web address into parts like the host name and the query values.",
        use: "Reading search values and links in servers and tools.",
        lang: "Node.js",
        code: `const u = new URL("https://devdash.com/learn?topic=node");
console.log(u.hostname);
console.log(u.pathname);
console.log(u.searchParams.get("topic"));`,
        noPreview: true,
        out: `devdash.com
/learn
node`,
      },
    ],
  },

  {
    id: "async",
    title: "Async Code",
    tags: [
      {
        tag: "callback",
        name: "Callbacks",
        what: "A function you hand to another function. It runs later, when the work is finished.",
        use: "The oldest way Node.js handles reading files and other slow tasks.",
        lang: "Node.js",
        code: `const fs = require("fs");

fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error: " + err.message);
    return;
  }
  console.log(data);
});
console.log("Reading file...");`,
        noPreview: true,
        out: `Reading file...
Learn Node.js today!`,
        tip: "Notice that Reading file prints first. Node does not wait for the file.",
      },
      {
        tag: "async / await",
        name: "Async and Await",
        what: "A cleaner way to wait for a slow task, using promises. The code reads from top to bottom.",
        use: "Reading files, calling APIs and talking to databases.",
        lang: "Node.js",
        code: `const fs = require("fs/promises");

async function run() {
  const text = await fs.readFile("notes.txt", "utf8");
  console.log(text);
}
run();`,
        noPreview: true,
        out: `Learn Node.js today!`,
        tip: "await can only be used inside a function marked async.",
      },
      {
        tag: "try / catch",
        name: "Error Handling",
        what: "Catches an error so your program does not crash. Missing files are a common error.",
        use: "Keeping a server alive when something goes wrong.",
        lang: "Node.js",
        code: `const fs = require("fs/promises");

async function run() {
  try {
    await fs.readFile("missing.txt", "utf8");
  } catch (err) {
    console.log("Could not read the file.");
    console.log(err.code);
  }
}
run();`,
        noPreview: true,
        out: `Could not read the file.
ENOENT`,
        tip: "ENOENT means: no such file or directory.",
      },
      {
        tag: "setTimeout",
        name: "Timers",
        what: "setTimeout runs code once after a delay. setInterval runs it again and again.",
        use: "Delays, retries and repeated checks.",
        lang: "Node.js",
        code: `console.log("Start");
setTimeout(() => {
  console.log("After 1 second");
}, 1000);
console.log("End");`,
        noPreview: true,
        out: `Start
End
After 1 second`,
      },
      {
        tag: "fetch",
        name: "Fetch in Node",
        what: "Node.js 18 and newer has fetch built in, just like the browser. It loads data from any API.",
        use: "Calling APIs from your server, like a weather service.",
        lang: "Node.js",
        code: `const url = "https://api.open-meteo.com/v1/forecast?latitude=31.55&longitude=74.34&current_weather=true";

async function getWeather() {
  const res = await fetch(url);
  const data = await res.json();
  console.log("Temperature: " + data.current_weather.temperature + " C");
}
getWeather();`,
        noPreview: true,
        out: `Temperature: 24 C`,
        tip: "The temperature in your terminal will be different, because it is live data.",
      },
    ],
  },

  {
    id: "http",
    title: "HTTP Server",
    tags: [
      {
        tag: "http.createServer",
        name: "Your First Server",
        what: "Creates a web server that answers every request with a message.",
        use: "The base of every Node.js website and API.",
        lang: "Node.js",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from my server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`,
        noPreview: true,
        out: `Server running at http://localhost:3000`,
        tip: "Open http://localhost:3000 in your browser while the server is running.",
      },
      {
        tag: "req.url",
        name: "Routing",
        what: "Checks the address the visitor asked for, and answers differently for each page.",
        use: "Making a home page, an about page and a not found page.",
        lang: "Node.js",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Home page");
  } else if (req.url === "/about") {
    res.end("About page");
  } else {
    res.statusCode = 404;
    res.end("Page not found");
  }
});

server.listen(3000);`,
        noPreview: true,
        out: `GET /        ->  Home page
GET /about   ->  About page
GET /other   ->  Page not found (404)`,
        tip: "Express makes routing much shorter. You will learn it in the Express guide.",
      },
      {
        tag: "application/json",
        name: "JSON Response",
        what: "Sends data as JSON, so a React app or a phone app can read it.",
        use: "Building APIs that return users, products and posts.",
        lang: "Node.js",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ name: "DevDash", learners: 3240 }));
});

server.listen(3000);`,
        noPreview: true,
        out: `{"name":"DevDash","learners":3240}`,
        tip: "Always set the Content-Type header so the client knows it is JSON.",
      },
      {
        tag: "req.method",
        name: "Request Method",
        what: "Tells you if the visitor is reading data (GET) or sending data (POST, PUT, DELETE).",
        use: "Building REST APIs that create, read, update and delete data.",
        lang: "Node.js",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.end("You are reading data");
  } else if (req.method === "POST") {
    res.end("You are sending data");
  } else {
    res.end("Another method: " + req.method);
  }
});

server.listen(3000);`,
        noPreview: true,
        out: `GET    ->  You are reading data
POST   ->  You are sending data
DELETE ->  Another method: DELETE`,
      },
    ],
  },

  {
    id: "tools",
    title: "npm & Tools",
    tags: [
      {
        tag: "npm init -y",
        name: "Start a Project",
        what: "Creates a package.json file, which describes your project and its packages.",
        use: "The first command in every Node.js project.",
        lang: "Terminal",
        code: `npm init -y`,
        noPreview: true,
        out: `Wrote to /my-project/package.json`,
        tip: "-y answers yes to all the questions, so it finishes at once.",
      },
      {
        tag: "npm install",
        name: "Install a Package",
        what: "Downloads a ready-made package from the internet into the node_modules folder.",
        use: "Adding Express, Mongoose, dotenv and thousands of other tools.",
        lang: "Terminal",
        code: `npm install express`,
        noPreview: true,
        out: `added 58 packages, and audited 59 packages in 3s`,
        tip: "Never upload the node_modules folder. Anyone can rebuild it with npm install.",
      },
      {
        tag: "scripts",
        name: "npm Scripts",
        what: "Short names for the commands you use often, stored in package.json.",
        use: "Starting a server with npm start or npm run dev.",
        lang: "JSON",
        code: `{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  }
}`,
        noPreview: true,
        out: `npm start     ->  runs: node app.js
npm run dev   ->  runs: nodemon app.js`,
        tip: "Only start has a shortcut. Other scripts need npm run before the name.",
      },
      {
        tag: "nodemon",
        name: "Auto Restart",
        what: "Restarts your server automatically every time you save a file.",
        use: "Developing faster, without stopping and starting the server by hand.",
        lang: "Terminal",
        code: `npm install --save-dev nodemon
npx nodemon app.js`,
        noPreview: true,
        out: `[nodemon] starting node app.js
Server running at http://localhost:3000
[nodemon] restarting due to changes...`,
        tip: "--save-dev means the package is only needed while you build the project.",
      },
      {
        tag: "dotenv",
        name: "Secrets with .env",
        what: "Keeps your passwords and keys in a .env file and loads them into process.env.",
        use: "Database links, API keys and secret tokens.",
        lang: "Node.js",
        code: `// .env file contains: APP_NAME=DevDash
require("dotenv").config();
console.log(process.env.APP_NAME);`,
        noPreview: true,
        out: `DevDash`,
        tip: "Never upload your .env file to GitHub. Add it to .gitignore.",
      },
    ],
  },
];

export const mistakes = [
  "Running node from the wrong folder, so the file is not found. Use cd to go to your project folder first.",
  "Forgetting to restart the server after changing the code (nodemon does this for you).",
  "Uploading the node_modules folder or the .env file to GitHub.",
  "Mixing require and import in the same project without setting type: module.",
  "Forgetting await, so you get a Promise instead of the real data.",
  "Not handling errors, so one missing file crashes the whole server.",
  "Starting a server on a port that is already in use.",
];

export const practice = [
  "Write a script that prints your name and the numbers 1 to 5.",
  "Create two files: math.js with an add function, and app.js that uses it.",
  "Write a file with fs.writeFileSync and then read it back and print it.",
  "Build a server with a home page, an about page and a 404 page.",
  "Make a server that returns a list of 3 courses as JSON.",
];
