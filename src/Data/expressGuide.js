export const starter = `mkdir my-api
cd my-api
npm init -y
npm install express
npm install -D nodemon

// server.js
const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("API is running"));

app.listen(3000, () => console.log("Server on port 3000"));`;

export const categories = [
    {
        id: "setup",
        title: "Setup & Basics",
        tags: [
            {
                tag: "express()",
                name: "First Server",
                what: "Express wraps Node's http module and gives you simple methods for routes, requests and responses.",
                use: "Every Node.js website or API you will build.",
                code: `const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});`,
                out: `$ node server.js
Server running on port 3000`,
                tip: "Open http://localhost:3000 in the browser. Stop the server with Ctrl + C.",
            },
            {
                tag: "nodemon",
                name: "Auto Restart",
                what: "nodemon restarts your server every time you save a file, so you do not stop and start it by hand.",
                use: "Faster development.",
                lang: "JSON",
                code: `{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

// then run:  npm run dev`,
                tip: "Use npm start on the live server and npm run dev on your own computer.",
            },
            {
                tag: "request → response",
                name: "How Express Works",
                what: "The browser sends a request. Express finds the matching route, runs middleware, and your function sends back one response.",
                use: "Understanding the big picture before writing code.",
                lang: "Flow",
                code: `Browser  --(GET /users/5)-->  Express
                              |
                    middleware (logger, json, auth)
                              |
                    route:  app.get("/users/:id")
                              |
Browser  <--(JSON response)--  res.json(user)`,
                tip: "Each request must get exactly one response. If you send none, the browser waits forever.",
            },
        ],
    },

    {
        id: "routing",
        title: "Routing",
        tags: [
            {
                tag: "get post put delete",
                name: "HTTP Methods",
                what: "The method tells the server what you want to do: GET reads, POST creates, PUT updates and DELETE removes.",
                use: "The four building blocks of every REST API.",
                code: `app.get("/books", (req, res) => res.send("List all books"));
app.post("/books", (req, res) => res.send("Create a book"));
app.put("/books/1", (req, res) => res.send("Update book 1"));
app.delete("/books/1", (req, res) => res.send("Delete book 1"));`,
                out: `GET    /books    ->  List all books
POST   /books    ->  Create a book
PUT    /books/1  ->  Update book 1
DELETE /books/1  ->  Delete book 1`,
            },
            {
                tag: "req.params / req.query",
                name: "Params & Query",
                what: "params come from the URL path (/users/5). query comes after the question mark (?page=2).",
                use: "Detail pages, search, filters and pagination.",
                code: `app.get("/users/:id", (req, res) => {
  res.send("User id: " + req.params.id);
});

app.get("/products", (req, res) => {
  const { category, page } = req.query;
  res.send("Category: " + category + ", page: " + (page || 1));
});`,
                out: `GET /users/5                          ->  User id: 5
GET /products?category=shoes&page=2   ->  Category: shoes, page: 2`,
                tip: "Everything in params and query arrives as text. Use Number() if you need a number.",
            },
            {
                tag: "express.Router()",
                name: "Router",
                what: "A Router groups related routes in their own file, then you mount it under a path.",
                use: "Keeping a big API organised (users, products, orders).",
                code: `// routes/books.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => res.send("All books"));
router.get("/:id", (req, res) => res.send("Book " + req.params.id));

module.exports = router;

// server.js
const books = require("./routes/books");
app.use("/api/books", books);`,
                out: `GET /api/books    ->  All books
GET /api/books/7  ->  Book 7`,
            },
            {
                tag: "app.route()",
                name: "Chained Routes",
                what: "When several methods share the same URL, chain them with route() instead of repeating the path.",
                use: "Cleaner code for the same resource.",
                code: `app.route("/books/:id")
  .get((req, res) => res.send("Read book"))
  .put((req, res) => res.send("Update book"))
  .delete((req, res) => res.send("Delete book"));`,
                tip: "Order matters. Express uses the first route that matches, so put specific routes before general ones.",
            },
        ],
    },

    {
        id: "middleware",
        title: "Middleware",
        tags: [
            {
                tag: "(req, res, next)",
                name: "Custom Middleware",
                what: "Middleware is a function that runs before your route. It can read the request, change it, stop it, or call next() to continue.",
                use: "Logging, checking login, measuring time.",
                code: `const logger = (req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
};

app.use(logger);`,
                out: `GET /
GET /api/books
POST /api/books`,
                tip: "Forgetting next() makes the request hang forever.",
            },
            {
                tag: "express.json()",
                name: "Built-in Middleware",
                what: "express.json() reads JSON bodies, express.urlencoded() reads HTML form data, and express.static() serves files.",
                use: "Without them, req.body is undefined.",
                code: `app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));`,
                tip: "Put these at the top, above your routes.",
            },
            {
                tag: "cors / morgan / helmet",
                name: "Third-party Middleware",
                what: "Install ready-made middleware: cors lets your frontend call the API, morgan logs requests, helmet adds safe headers.",
                use: "Connecting React to your API and basic security.",
                code: `// npm install cors morgan helmet
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");

app.use(cors());
app.use(morgan("dev"));
app.use(helmet());`,
                out: `GET /api/books 200 4.2 ms - 85`,
            },
            {
                tag: "app.get(path, mw, handler)",
                name: "Route-level Middleware",
                what: "Add middleware to one route only by placing it before the final handler.",
                use: "Protecting only some routes, like /dashboard.",
                code: `const onlyAdmin = (req, res, next) => {
  if (req.headers["x-role"] !== "admin") {
    return res.status(403).json({ error: "Admins only" });
  }
  next();
};

app.get("/admin", onlyAdmin, (req, res) => {
  res.send("Welcome, admin");
});`,
                out: `GET /admin (no header)         ->  403 { "error": "Admins only" }
GET /admin (x-role: admin)    ->  Welcome, admin`,
            },
        ],
    },

    {
        id: "reqres",
        title: "Request & Response",
        tags: [
            {
                tag: "req.body / req.headers",
                name: "Reading the Request",
                what: "req holds everything the client sent: body, headers, params, query and more.",
                use: "Forms, login data and tokens.",
                code: `app.post("/signup", (req, res) => {
  const { name, email } = req.body;
  console.log(req.headers["content-type"]);
  res.json({ message: "Hello " + name, email });
});`,
                out: `POST /signup   body: { "name": "Ali", "email": "ali@mail.com" }
Response: { "message": "Hello Ali", "email": "ali@mail.com" }`,
            },
            {
                tag: "res.send / json / status",
                name: "Sending Responses",
                what: "res.send sends text or HTML, res.json sends JSON, res.status sets the status code, res.redirect sends the user elsewhere.",
                use: "Every answer your API gives back.",
                code: `app.get("/text", (req, res) => res.send("Plain text"));
app.get("/data", (req, res) => res.json({ ok: true }));
app.get("/old", (req, res) => res.redirect("/new"));
app.get("/missing", (req, res) => res.status(404).json({ error: "Not found" }));
app.get("/page", (req, res) => res.sendFile(__dirname + "/index.html"));`,
            },
            {
                tag: "status codes",
                name: "Common Status Codes",
                what: "A status code tells the client what happened. Use the right one so your frontend can react correctly.",
                use: "Clear communication between API and frontend.",
                lang: "Cheat sheet",
                code: `200  OK              request worked
201  Created         new item saved
400  Bad Request     wrong or missing data
401  Unauthorized    not logged in
403  Forbidden       logged in, but not allowed
404  Not Found       item or URL does not exist
500  Server Error    something broke on the server`,
            },
        ],
    },

    {
        id: "rest",
        title: "Build a REST API",
        tags: [
            {
                tag: "CRUD",
                name: "Full CRUD API",
                what: "Create, Read, Update and Delete for one resource. This is the heart of almost every backend.",
                use: "Todos, products, posts, students, anything.",
                code: `let todos = [{ id: 1, text: "Learn Express", done: false }];

app.get("/todos", (req, res) => res.json(todos));

app.get("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.json(todo);
});

app.post("/todos", (req, res) => {
  const todo = { id: Date.now(), text: req.body.text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.put("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  todo.text = req.body.text ?? todo.text;
  todo.done = req.body.done ?? todo.done;
  res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.json({ ok: true });
});`,
                tip: "Data is lost when the server restarts. A database fixes that (see the Database section).",
            },
            {
                tag: "validation",
                name: "Validate Input",
                what: "Never trust the client. Check required fields and return 400 with a clear message if something is wrong.",
                use: "Stopping bad data from reaching your database.",
                code: `app.post("/todos", (req, res) => {
  const { text } = req.body;

  if (!text || text.trim().length < 3) {
    return res.status(400).json({ error: "Text must be at least 3 characters" });
  }

  res.status(201).json({ id: Date.now(), text: text.trim() });
});`,
                out: `POST /todos  { "text": "hi" }
-> 400 { "error": "Text must be at least 3 characters" }`,
                tip: "For bigger apps use libraries like zod, joi or express-validator.",
            },
            {
                tag: "controllers",
                name: "Controllers",
                what: "Move the logic out of the route file into controller functions. Routes stay short and easy to read.",
                use: "Clean, testable code in real projects.",
                code: `// controllers/todoController.js
exports.getTodos = (req, res) => res.json(todos);

exports.createTodo = (req, res) => {
  const todo = { id: Date.now(), text: req.body.text };
  todos.push(todo);
  res.status(201).json(todo);
};

// routes/todos.js
const { getTodos, createTodo } = require("../controllers/todoController");
router.get("/", getTodos);
router.post("/", createTodo);`,
            },
            {
                tag: "curl / Postman",
                name: "Test Your API",
                what: "Browsers can only test GET easily. Use Postman, Thunder Client (VS Code) or curl to try POST, PUT and DELETE.",
                use: "Checking every route before connecting React.",
                lang: "Terminal",
                code: `curl http://localhost:3000/todos

curl -X POST http://localhost:3000/todos ^
  -H "Content-Type: application/json" ^
  -d "{\\"text\\":\\"Learn Express\\"}"

curl -X DELETE http://localhost:3000/todos/1`,
                out: `[{"id":1,"text":"Learn Express","done":false}]
{"id":1730000000000,"text":"Learn Express","done":false}
{"ok":true}`,
                tip: "The ^ is the Windows line break. On Mac and Linux use \\ instead.",
            },
        ],
    },

    {
        id: "errors",
        title: "Errors & Security",
        tags: [
            {
                tag: "404 + error handler",
                name: "Error Handling",
                what: "A catch-all route handles unknown URLs. A function with four parameters (err, req, res, next) handles every error.",
                use: "Friendly messages instead of crashes.",
                code: `// at the very end of server.js
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(err.status || 500).json({ error: err.message });
});`,
                tip: "Use next(err) inside a route to send an error to this handler.",
            },
            {
                tag: "try / catch + next(err)",
                name: "Async Errors",
                what: "Wrap async routes in try/catch and pass errors to next(), otherwise a failed database call can crash the request.",
                use: "Every route that uses await.",
                code: `app.get("/users", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
});`,
            },
            {
                tag: "bcrypt",
                name: "Register & Login",
                what: "Hash passwords with bcrypt before saving, and compare the hash on login. Never store a plain password.",
                use: "Safe signup and login.",
                code: `// npm install bcrypt
const bcrypt = require("bcrypt");

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  await User.create({ email, password: hash });
  res.status(201).json({ message: "Registered" });
});

app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  const ok = user && (await bcrypt.compare(req.body.password, user.password));
  if (!ok) return res.status(401).json({ error: "Wrong email or password" });
  res.json({ message: "Logged in" });
});`,
                tip: "Give the same error for wrong email and wrong password, so attackers learn nothing.",
            },
            {
                tag: "jsonwebtoken",
                name: "Protect Routes with JWT",
                what: "On login, send the user a signed token. A middleware checks that token before allowing access to private routes.",
                use: "Dashboards, profiles and any private data.",
                code: `// npm install jsonwebtoken
const jwt = require("jsonwebtoken");

// on login:
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
res.json({ token });

// middleware/auth.js
module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").split(" ")[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
};

// use it:
app.get("/profile", auth, (req, res) => res.json({ id: req.user.id }));`,
                tip: "The frontend sends the header:  Authorization: Bearer <token>",
            },
            {
                tag: "express-rate-limit",
                name: "Rate Limiting",
                what: "Limit how many requests one user can make in a time window. It slows down spam and password guessing.",
                use: "Login routes and public APIs.",
                code: `// npm install express-rate-limit
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use("/api", limiter);`,
                out: `After 100 requests in 15 minutes:
429 Too Many Requests`,
            },
        ],
    },

    {
        id: "db",
        title: "Database & Deploy",
        tags: [
            {
                tag: "mongoose",
                name: "Routes with MongoDB",
                what: "Replace the in-memory array with a Mongoose model. Now your data stays after a restart.",
                use: "Real apps with permanent data.",
                code: `// models/Todo.js
const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Todo",
  new mongoose.Schema({
    text: { type: String, required: true },
    done: { type: Boolean, default: false },
  })
);

// routes
app.get("/todos", async (req, res) => res.json(await Todo.find()));

app.post("/todos", async (req, res) => {
  const todo = await Todo.create({ text: req.body.text });
  res.status(201).json(todo);
});

app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});`,
            },
            {
                tag: "folders",
                name: "Project Structure",
                what: "A clean layout where each folder has one job. Start simple and grow into this.",
                use: "Projects that stay easy to read and change.",
                lang: "Folders",
                code: `my-api/
  server.js          start the server
  app.js             express setup and middleware
  .env               secrets (never upload)
  routes/            URL -> controller
  controllers/       the logic
  models/            database schemas
  middleware/        auth, validation, errors
  config/db.js       database connection`,
            },
            {
                tag: "process.env.PORT",
                name: "Deploy",
                what: "Hosting services give you the port through an environment variable. Read it, and set your secrets in the host's dashboard.",
                use: "Putting your API online (Render, Railway, etc.).",
                code: `const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

// package.json
// "scripts": { "start": "node server.js" }`,
                tip: "Also set your frontend address in cors({ origin: 'https://your-site.com' }) when you go live.",
            },
        ],
    },
];

export const mistakes = [
    "Forgetting app.use(express.json()), so req.body is undefined.",
    "Forgetting next() in middleware, so the request hangs.",
    "Sending two responses in one route (always return after res.status(...).json(...)).",
    "Putting the 404 and error handlers above the routes (they belong at the end).",
    "Not using await or try/catch around database calls.",
    "Saving plain text passwords instead of hashing them.",
    "Hard-coding secrets in code instead of using .env.",
    "Forgetting cors(), so your React app is blocked by the browser.",
];

export const practice = [
    "Build a /todos API with GET, POST, PUT and DELETE and test it in Postman.",
    "Add validation so empty todos return a 400 error.",
    "Move the routes into a Router file and the logic into a controller.",
    "Add register and login with bcrypt and JWT, and protect a /profile route.",
    "Connect your API to MongoDB and call it from your React app.",
];