export const starter = `// app.js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`;

export const categories = [
  {
    id: "basics",
    title: "Basics",
    tags: [
      {
        tag: "npm install express",
        name: "Install Express",
        what: "Express is a package, so you first start a project and then install it with npm.",
        use: "The first step of every Express project.",
        lang: "Terminal",
        code: `npm init -y
npm install express`,
        noPreview: true,
        out: `Wrote to /my-api/package.json
added 64 packages in 3s`,
        tip: "Run these commands inside your project folder.",
      },
      {
        tag: "express()",
        name: "Your First Server",
        what: "Creates an Express app and starts listening for visitors on a port.",
        use: "The base of every Express website and API.",
        lang: "Node.js",
        code: `const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`,
        noPreview: true,
        out: `Server running at http://localhost:3000`,
        tip: "Open http://localhost:3000 in your browser while the server is running.",
      },
      {
        tag: "res.send / res.json",
        name: "Send a Response",
        what: "res.send sends text or HTML. res.json sends data as JSON, which React and phone apps can read.",
        use: "Answering every request with a page or with data.",
        lang: "Node.js",
        code: `app.get("/hello", (req, res) => {
  res.send("<h1>Hello!</h1>");
});

app.get("/api/info", (req, res) => {
  res.json({ name: "DevDash", learners: 3240 });
});`,
        noPreview: true,
        out: `GET /hello      ->  Hello! (as a heading)
GET /api/info   ->  {"name":"DevDash","learners":3240}`,
        tip: "Use res.json for APIs. It also sets the Content-Type header for you.",
      },
      {
        tag: "res.status()",
        name: "Status Codes",
        what: "A number that tells the client how the request went. 200 is ok, 404 is not found and 500 is a server error.",
        use: "Telling the client if something worked, was missing or failed.",
        lang: "Node.js",
        code: `app.get("/old-page", (req, res) => {
  res.status(404).send("Page not found");
});

app.post("/users", (req, res) => {
  res.status(201).json({ message: "User created" });
});`,
        noPreview: true,
        out: `GET /old-page  ->  404  Page not found
POST /users    ->  201  {"message":"User created"}`,
        tip: "201 means created. Use it after saving something new.",
      },
    ],
  },

  {
    id: "routing",
    title: "Routing",
    tags: [
      {
        tag: "req.params",
        name: "Route Parameters",
        what: "A part of the address that changes, written with a colon, like :id. Its value is in req.params.",
        use: "Opening one user, one product or one blog post.",
        lang: "Node.js",
        code: `app.get("/users/:id", (req, res) => {
  res.send("User id: " + req.params.id);
});`,
        noPreview: true,
        out: `GET /users/42    ->  User id: 42
GET /users/ali   ->  User id: ali`,
        tip: "Params are always text. Use Number(req.params.id) when you need a number.",
      },
      {
        tag: "req.query",
        name: "Query Strings",
        what: "The values after a question mark in the address, like ?topic=node. Express puts them in req.query.",
        use: "Search boxes, filters and pages of results.",
        lang: "Node.js",
        code: `app.get("/search", (req, res) => {
  const topic = req.query.topic;
  res.send("Searching for: " + topic);
});`,
        noPreview: true,
        out: `GET /search?topic=node   ->  Searching for: node`,
      },
      {
        tag: "app.post",
        name: "POST and req.body",
        what: "A POST route receives data that the client sends. The data is in req.body.",
        use: "Signup, login and contact forms.",
        lang: "Node.js",
        code: `app.use(express.json());

app.post("/login", (req, res) => {
  const { email } = req.body;
  res.json({ message: "Welcome, " + email });
});`,
        noPreview: true,
        out: `POST /login  with  {"email":"ali@mail.com"}
->  {"message":"Welcome, ali@mail.com"}`,
        tip: "Without express.json() the body is undefined.",
      },
      {
        tag: "app.put / app.delete",
        name: "PUT and DELETE",
        what: "PUT changes something that already exists. DELETE removes it.",
        use: "Editing and deleting posts, users and products.",
        lang: "Node.js",
        code: `app.put("/users/:id", (req, res) => {
  res.send("Updated user " + req.params.id);
});

app.delete("/users/:id", (req, res) => {
  res.send("Deleted user " + req.params.id);
});`,
        noPreview: true,
        out: `PUT    /users/5  ->  Updated user 5
DELETE /users/5  ->  Deleted user 5`,
      },
      {
        tag: "app.route",
        name: "Chained Routes",
        what: "Groups all the methods of one address together, so you write the path only once.",
        use: "Keeping the routes of one resource tidy.",
        lang: "Node.js",
        code: `app.route("/books")
  .get((req, res) => res.send("All books"))
  .post((req, res) => res.send("Book added"));`,
        noPreview: true,
        out: `GET  /books  ->  All books
POST /books  ->  Book added`,
      },
    ],
  },

  {
    id: "middleware",
    title: "Middleware",
    tags: [
      {
        tag: "app.use",
        name: "Custom Middleware",
        what: "A function that runs before your routes. It can read the request, change it, or stop it. next() continues.",
        use: "Logging, checking login and measuring time.",
        lang: "Node.js",
        code: `app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
});`,
        noPreview: true,
        out: `GET /
GET /users/42
POST /login`,
        tip: "If you forget next(), the request hangs and never gets an answer.",
      },
      {
        tag: "express.json()",
        name: "JSON Body Parser",
        what: "Built-in middleware that reads a JSON body and puts it in req.body.",
        use: "Every API that receives data from React or a phone app.",
        lang: "Node.js",
        code: `app.use(express.json());

app.post("/echo", (req, res) => {
  res.json(req.body);
});`,
        noPreview: true,
        out: `POST /echo  with  {"name":"Ali"}
->  {"name":"Ali"}`,
        tip: "Write app.use(express.json()) above your routes.",
      },
      {
        tag: "express.static",
        name: "Static Files",
        what: "Serves the files of a folder, like HTML, CSS, images and JavaScript, without writing a route for each one.",
        use: "Hosting a website or a React build.",
        lang: "Node.js",
        code: `app.use(express.static("public"));`,
        noPreview: true,
        out: `public/index.html   ->  http://localhost:3000/
public/logo.png     ->  http://localhost:3000/logo.png`,
      },
      {
        tag: "404 handler",
        name: "Not Found Page",
        what: "A middleware placed after all routes. It runs when no route matched.",
        use: "Showing a friendly message for wrong addresses.",
        lang: "Node.js",
        code: `// all your routes go above this

app.use((req, res) => {
  res.status(404).send("Sorry, page not found");
});`,
        noPreview: true,
        out: `GET /wrong-page  ->  404  Sorry, page not found`,
        tip: "Order matters. Put this one last.",
      },
      {
        tag: "(err, req, res, next)",
        name: "Error Handler",
        what: "A middleware with four parameters. Express sends every error to it.",
        use: "Answering with a clean error instead of crashing the server.",
        lang: "Node.js",
        code: `app.get("/crash", (req, res) => {
  throw new Error("Something broke");
});

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).json({ error: "Server error" });
});`,
        noPreview: true,
        out: `(terminal)  Something broke
GET /crash  ->  500  {"error":"Server error"}`,
        tip: "It must have exactly four parameters, or Express will not treat it as an error handler.",
      },
    ],
  },

  {
    id: "rest",
    title: "REST API (CRUD)",
    tags: [
      {
        tag: "GET /items",
        name: "Read All",
        what: "Returns the whole list. Here the data lives in an array, later it will come from a database.",
        use: "A page that shows all products or all posts.",
        lang: "Node.js",
        code: `let todos = [
  { id: 1, text: "Learn HTML" },
  { id: 2, text: "Learn Express" },
];

app.get("/api/todos", (req, res) => {
  res.json(todos);
});`,
        noPreview: true,
        out: `GET /api/todos
->  [{"id":1,"text":"Learn HTML"},{"id":2,"text":"Learn Express"}]`,
      },
      {
        tag: "GET /items/:id",
        name: "Read One",
        what: "Finds one item by its id and returns 404 if it does not exist.",
        use: "A page that shows a single product or post.",
        lang: "Node.js",
        code: `app.get("/api/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.json(todo);
});`,
        noPreview: true,
        out: `GET /api/todos/1   ->  {"id":1,"text":"Learn HTML"}
GET /api/todos/99  ->  404  {"error":"Todo not found"}`,
      },
      {
        tag: "POST /items",
        name: "Create",
        what: "Adds a new item using the data from req.body and returns it with status 201.",
        use: "Adding a task, a post or a product.",
        lang: "Node.js",
        code: `app.post("/api/todos", (req, res) => {
  const todo = { id: Date.now(), text: req.body.text };
  todos.push(todo);
  res.status(201).json(todo);
});`,
        noPreview: true,
        out: `POST /api/todos  with  {"text":"Build an API"}
->  201  {"id":1700000000000,"text":"Build an API"}`,
        tip: "Date.now() is a quick way to get a unique id while learning.",
      },
      {
        tag: "PUT /items/:id",
        name: "Update",
        what: "Finds an item and changes its data.",
        use: "Editing a task, a profile or a product.",
        lang: "Node.js",
        code: `app.put("/api/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  todo.text = req.body.text;
  res.json(todo);
});`,
        noPreview: true,
        out: `PUT /api/todos/1  with  {"text":"Learn HTML and CSS"}
->  {"id":1,"text":"Learn HTML and CSS"}`,
      },
      {
        tag: "DELETE /items/:id",
        name: "Delete",
        what: "Removes an item from the list.",
        use: "Deleting a task, a comment or a product.",
        lang: "Node.js",
        code: `app.delete("/api/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.json({ message: "Deleted" });
});`,
        noPreview: true,
        out: `DELETE /api/todos/1  ->  {"message":"Deleted"}`,
        tip: "Together, these five routes are called CRUD: Create, Read, Update, Delete.",
      },
    ],
  },

  {
    id: "structure",
    title: "Project Structure",
    tags: [
      {
        tag: "express.Router()",
        name: "Router",
        what: "A mini app for one group of routes. It keeps big projects organized in separate files.",
        use: "Putting user routes, product routes and auth routes in their own files.",
        lang: "Node.js",
        code: `// routes/users.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => res.send("All users"));
router.get("/:id", (req, res) => res.send("User " + req.params.id));

module.exports = router;

// app.js
app.use("/users", require("./routes/users"));`,
        noPreview: true,
        out: `GET /users     ->  All users
GET /users/7   ->  User 7`,
        tip: "The path in app.use is added in front of every route inside the router.",
      },
      {
        tag: "cors()",
        name: "CORS",
        what: "Lets a website on another address, like your React app, call your API. Browsers block it by default.",
        use: "Connecting a React front end to an Express back end.",
        lang: "Node.js",
        code: `// npm install cors
const cors = require("cors");

app.use(cors());`,
        noPreview: true,
        out: `React app (localhost:5173)  ->  API (localhost:3000)   allowed`,
        tip: "If React says blocked by CORS policy, you forgot this line.",
      },
      {
        tag: "process.env.PORT",
        name: "Port and Environment",
        what: "Reads the port and secrets from environment variables, so your code works on your computer and on a host.",
        use: "Deploying your API to Render, Railway or any server.",
        lang: "Node.js",
        code: `require("dotenv").config();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});`,
        noPreview: true,
        out: `Server running on port 3000`,
        tip: "Never upload your .env file to GitHub.",
      },
      {
        tag: "validation",
        name: "Validate Input",
        what: "Check the data before you use it, and answer with 400 if something is missing.",
        use: "Stopping empty or wrong data from entering your app.",
        lang: "Node.js",
        code: `app.post("/signup", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: "Password is too short" });
  }
  res.status(201).json({ message: "Account created" });
});`,
        noPreview: true,
        out: `POST /signup  with  {"email":"a@mail.com"}
->  400  {"error":"Email and password are required"}`,
        tip: "Never trust data from the client. Always check it on the server.",
      },
    ],
  },
];

export const mistakes = [
  "Forgetting next() in a middleware, so the request hangs forever.",
  "Putting app.use(express.json()) below the routes, so req.body is undefined.",
  "Putting the 404 handler above your routes, so every page says not found.",
  "Sending two responses for one request, which causes a Cannot set headers error.",
  "Forgetting to use cors() when React and Express run on different ports.",
  "Treating req.params.id as a number. It is always text.",
  "Uploading your .env file or node_modules to GitHub.",
];

export const practice = [
  "Build a server with a home route and an about route.",
  "Make a route /greet/:name that answers with Hello and the name.",
  "Create a full CRUD API for a list of books with an array.",
  "Write a middleware that logs the method, the address and the time of every request.",
  "Split your routes into a Router file and connect it with app.use.",
];
