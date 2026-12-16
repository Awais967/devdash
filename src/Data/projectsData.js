const projects = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    level: "Beginner",
    desc: "Build your own portfolio website with HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    time: "4 Days",
    image: "/profile_page.jpg",
    videoId: "UqHILyzcULE",
    overview:
      "A personal website with your name, skills, projects and contact links. This is the first project every developer should have.",
    learn: [
      "The basic structure of an HTML page",
      "Colors, fonts and spacing with CSS",
      "Making a page responsive for mobile",
      "Adding links and sections",
    ],
    steps: [
      [
        "Create a folder",
        "Make a new folder and put an index.html file inside it.",
      ],
      [
        "Write the HTML structure",
        "Paste the starter code below and add your own name and role.",
      ],
      ["Add your intro", "Write two lines about yourself and add your photo."],
      ["Style it with CSS", "Change colors, font sizes and spacing."],
      [
        "Add your links",
        "Put your real GitHub and LinkedIn links on the page.",
      ],
      [
        "Check on mobile",
        "Make the browser window smaller and fix anything that breaks.",
      ],
    ],
    lang: "HTML + CSS",
    starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  <style>
    body { font-family: Arial, sans-serif; background: #0b0e14; color: #fff; text-align: center; padding: 40px 16px; }
    .avatar { width: 120px; height: 120px; border-radius: 50%; background: #ff9500; color: #000;
              font-size: 48px; font-weight: 700; display: flex; align-items: center; justify-content: center; margin: 0 auto; }
    h1 { margin: 16px 0 4px; }
    .role { color: #ff9500; }
    a { color: #ff9500; margin: 0 8px; }
  </style>
</head>
<body>
  <div class="avatar">Y</div>
  <h1>Your Name</h1>
  <p class="role">Web Developer</p>
  <p>Write two lines about yourself here.</p>
  <a href="#">GitHub</a>
  <a href="#">LinkedIn</a>
</body>
</html>`,
    tasks: [
      "Add your real photo",
      "Create a skills list using ul and li",
      "Add a projects section with 3 cards",
    ],
  },
  {
    slug: "restaurant-website",
    title: "Restaurant Website",
    level: "Beginner",
    desc: "Create a responsive restaurant website with a menu and booking button.",
    tags: ["HTML", "CSS", "JavaScript"],
    time: "5 Days",
    image: "",
    videoId: "tEdweulujhk",
    overview:
      "A one-page website for a restaurant with a hero banner, a menu and a contact section. You will practice layout, cards and styling.",
    learn: [
      "Building a page with sections",
      "Flexbox and CSS grid for layouts",
      "Styling cards and buttons",
      "Making the page look good on mobile",
    ],
    steps: [
      [
        "Plan the sections",
        "Write down the sections: hero, menu, about and contact.",
      ],
      [
        "Build the HTML",
        "Create a header, a menu list and a footer using the starter code.",
      ],
      ["Style the hero", "Add a big title and a Book a Table button."],
      ["Create menu cards", "Use CSS grid to show each dish in its own card."],
      [
        "Add your own dishes",
        "Replace the sample dishes with your own food and prices.",
      ],
      [
        "Check on mobile",
        "Make the window smaller and fix anything that breaks.",
      ],
    ],
    lang: "HTML + CSS",
    starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tasty Bites</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #1a1210; color: #fff; }
    .hero { text-align: center; padding: 50px 16px; background: #2a1c17; }
    .hero h1 { margin: 0 0 8px; color: #ffb347; }
    .btn { display: inline-block; margin-top: 12px; padding: 10px 22px; background: #ffb347; color: #000;
           border-radius: 8px; font-weight: 700; text-decoration: none; }
    .menu { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; padding: 24px; }
    .dish { background: #2a1c17; border: 1px solid #4a3328; border-radius: 10px; padding: 14px; }
    .dish h3 { margin: 0 0 6px; }
    .price { color: #ffb347; font-weight: 700; }
    footer { text-align: center; padding: 16px; color: #aaa; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>Tasty Bites</h1>
    <p>Fresh food, cooked with love.</p>
    <a class="btn" href="#">Book a Table</a>
  </div>
  <div class="menu">
    <div class="dish"><h3>Chicken Biryani</h3><p>Rice with spiced chicken.</p><span class="price">$8</span></div>
    <div class="dish"><h3>Beef Burger</h3><p>Juicy burger with fries.</p><span class="price">$6</span></div>
    <div class="dish"><h3>Pasta Alfredo</h3><p>Creamy white sauce pasta.</p><span class="price">$7</span></div>
    <div class="dish"><h3>Chocolate Cake</h3><p>Sweet and soft.</p><span class="price">$4</span></div>
  </div>
  <footer>Open daily 12 PM - 11 PM</footer>
</body>
</html>`,
    tasks: [
      "Add a hover effect on the dish cards",
      "Add a contact section with address and phone",
      "Add a photo of each dish",
    ],
  },
  {
    slug: "calculator",
    title: "Calculator",
    level: "Beginner",
    desc: "Build a working calculator and learn JavaScript events and logic.",
    tags: ["HTML", "CSS", "JavaScript"],
    time: "2 Days",
    image: "",
    videoId: "3SqLY-4Bqv8",
    overview:
      "A calculator with number buttons, operators and a screen. It is a classic first JavaScript project.",
    learn: [
      "Handling button clicks",
      "Working with strings and numbers",
      "Updating the screen with the DOM",
      "Basic error handling",
    ],
    steps: [
      [
        "Build the layout",
        "Create a screen and a grid of buttons with HTML and CSS.",
      ],
      ["Store the keys", "Keep the button labels in a JavaScript array."],
      ["Handle clicks", "Add each pressed key to the screen text."],
      [
        "Calculate the result",
        "When = is pressed, work out the answer and show it.",
      ],
      ["Add a clear button", "The C button should reset the screen to 0."],
      ["Handle mistakes", "Show Error if the expression is not valid."],
    ],
    lang: "HTML + JavaScript",
    starter: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial; background: #0b0e14; display: flex; justify-content: center; padding: 30px; }
    .calc { width: 260px; background: #111720; padding: 14px; border-radius: 14px; border: 1px solid #2a3140; }
    #screen { width: 100%; box-sizing: border-box; padding: 14px; font-size: 22px; text-align: right;
              border: 0; border-radius: 8px; background: #0b0e14; color: #fff; margin-bottom: 10px; }
    .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    button { padding: 14px 0; font-size: 18px; border: 0; border-radius: 8px; background: #2a3140; color: #fff; cursor: pointer; }
    button.op { background: #ff9f0a; color: #000; font-weight: 700; }
  </style>
</head>
<body>
  <div class="calc">
    <input id="screen" readonly value="0">
    <div class="keys" id="keys"></div>
  </div>

  <script>
    var keys = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"];
    var screen = document.getElementById("screen");
    var box = document.getElementById("keys");

    keys.forEach(function (k) {
      var b = document.createElement("button");
      b.textContent = k;
      if ("/*-+=".indexOf(k) > -1) b.className = "op";
      b.onclick = function () { press(k); };
      box.appendChild(b);
    });

    function press(k) {
      if (k === "C") { screen.value = "0"; return; }
      if (k === "=") {
        try {
          if (!/^[0-9+\\-*/. ]+$/.test(screen.value)) throw new Error("bad");
          screen.value = String(new Function("return " + screen.value)());
        } catch (e) {
          screen.value = "Error";
        }
        return;
      }
      if (screen.value === "0" || screen.value === "Error") screen.value = "";
      screen.value += k;
    }
  </script>
</body>
</html>`,
    tasks: [
      "Add a backspace button",
      "Let the keyboard keys work too",
      "Stop the user from typing two operators in a row",
    ],
  },
  {
    slug: "todo-app",
    title: "Todo App",
    level: "Beginner",
    desc: "Add, complete and delete tasks while learning DOM and events.",
    tags: ["HTML", "CSS", "JavaScript"],
    time: "3 Days",
    image: "/Todo_page.jpg",
    videoId: "3OqWCGVaOkA",
    overview:
      "A small app where you add tasks, mark them as done and delete them. You will learn the DOM and events, which are the foundation of JavaScript.",
    learn: [
      "Selecting elements from the DOM",
      "Button click and form submit events",
      "Storing data in an array and rendering it",
      "Saving data with localStorage",
    ],
    steps: [
      [
        "Build the HTML",
        "Create an input, an Add button and an empty list (ul).",
      ],
      ["Create the array", "Keep your tasks in a JavaScript array."],
      [
        "Write the add function",
        "When the button is clicked, push the input text into the array and render the list again.",
      ],
      ["Mark tasks as done", "Clicking a task should draw a line through it."],
      [
        "Add a delete button",
        "Each task gets a Delete button that removes it from the array.",
      ],
      [
        "Save the tasks",
        "Store the tasks in localStorage so they survive a page refresh.",
      ],
    ],
    lang: "HTML + JavaScript",
    starter: `<!DOCTYPE html>
<html>
<body style="font-family:Arial;background:#0b0e14;color:#fff;max-width:420px;margin:40px auto;">
  <h2>My Todo List</h2>
  <input id="task" placeholder="New task">
  <button id="add">Add</button>
  <ul id="list"></ul>

  <script>
    let tasks = [];
    const list = document.getElementById("list");

    function render() {
      list.innerHTML = "";
      tasks.forEach((t, i) => {
        const li = document.createElement("li");
        li.textContent = t.text + " ";
        li.style.textDecoration = t.done ? "line-through" : "none";
        li.onclick = () => { tasks[i].done = !tasks[i].done; render(); };

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.onclick = (e) => { e.stopPropagation(); tasks.splice(i, 1); render(); };

        li.appendChild(del);
        list.appendChild(li);
      });
    }

    document.getElementById("add").onclick = () => {
      const input = document.getElementById("task");
      if (!input.value.trim()) return;
      tasks.push({ text: input.value.trim(), done: false });
      input.value = "";
      render();
    };
  </script>
</body>
</html>`,
    tasks: [
      "Let the Enter key add a task too",
      "Save the tasks with localStorage",
      "Show how many tasks are still remaining",
    ],
  },
  {
    slug: "quiz-app",
    title: "Quiz App",
    level: "Intermediate",
    desc: "Questions, score tracking and a result screen using JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    time: "4 Days",
    image: "/Quiz_page.jpg",
    videoId: "CtLx3uVTGOs",
    overview:
      "A quiz where questions appear one by one, you pick an answer and your score is shown at the end. You will practice arrays, objects and the DOM.",
    learn: [
      "Storing questions as an array of objects",
      "Showing one question at a time",
      "Checking answers and keeping a score",
      "Building a result screen with a restart button",
    ],
    steps: [
      [
        "Create the questions",
        "Each question has its text, its options and the correct answer.",
      ],
      ["Show the question", "Display the question and its options as buttons."],
      ["Check the answer", "Add one to the score for a correct answer."],
      ["Go to the next question", "Move to the next one after every answer."],
      [
        "Show the result",
        "After the last question, show the score and a Restart button.",
      ],
      [
        "Improve the design",
        "Use green and red colors for right and wrong answers.",
      ],
    ],
    lang: "HTML + JavaScript",
    starter: `<!DOCTYPE html>
<html>
<body style="font-family:Arial;background:#0b0e14;color:#fff;max-width:460px;margin:30px auto;padding:0 16px">
  <h2>Quick Quiz</h2>
  <div id="box"></div>

  <script>
    var questions = [
      { q: "What does HTML stand for?", options: ["HyperText Markup Language", "High Tech Mode", "Home Tool"], answer: 0 },
      { q: "Which language makes pages interactive?", options: ["CSS", "JavaScript", "HTML"], answer: 1 },
      { q: "Which tag makes the biggest heading?", options: ["h6", "head", "h1"], answer: 2 }
    ];
    var index = 0;
    var score = 0;
    var box = document.getElementById("box");

    function show() {
      box.innerHTML = "";
      if (index >= questions.length) {
        var r = document.createElement("h3");
        r.textContent = "Score: " + score + " / " + questions.length;
        var again = document.createElement("button");
        again.textContent = "Restart";
        again.onclick = function () { index = 0; score = 0; show(); };
        box.appendChild(r);
        box.appendChild(again);
        return;
      }
      var h = document.createElement("h3");
      h.textContent = questions[index].q;
      box.appendChild(h);
      questions[index].options.forEach(function (o, i) {
        var b = document.createElement("button");
        b.textContent = o;
        b.style.cssText = "display:block;width:100%;margin:8px 0;padding:10px;border-radius:8px;border:1px solid #2a3140;background:#111720;color:#fff;cursor:pointer";
        b.onclick = function () {
          if (i === questions[index].answer) score++;
          index++;
          show();
        };
        box.appendChild(b);
      });
    }

    show();
  </script>
</body>
</html>`,
    tasks: [
      "Add at least 10 questions",
      "Show different colors for correct and wrong answers",
      "Save the highest score in localStorage",
    ],
  },
  {
    slug: "weather-app",
    title: "Weather App",
    level: "Intermediate",
    desc: "Fetch live data from a public API and show it in a clean UI.",
    tags: ["JavaScript", "API"],
    time: "4 Days",
    image: "/Weather_page.jpg",
    videoId: "QuKYGWREEZs",
    overview:
      "In this app you get real weather data from the internet and show it in a clean design. You will learn what an API is, plus fetch and async/await.",
    learn: [
      "What an API is",
      "fetch and async/await",
      "Reading JSON data",
      "Handling loading and error states",
    ],
    steps: [
      ["Choose an API", "Use the free Open-Meteo API. It does not need a key."],
      [
        "Fetch the data",
        "Run the starter code below and look at the response in the console.",
      ],
      [
        "Show it on the page",
        "Display the temperature and wind speed in HTML.",
      ],
      [
        "Add city search",
        "Take a city name from an input and look up its latitude and longitude.",
      ],
      [
        "Handle loading and errors",
        "Show Loading while waiting, and a clear message if something fails.",
      ],
      ["Improve the design", "Add a card layout, icons and colors."],
    ],
    lang: "JavaScript",
    starter: `// Weather for Lahore (Open-Meteo, no API key needed)
const url =
  "https://api.open-meteo.com/v1/forecast?latitude=31.55&longitude=74.34&current_weather=true";

async function getWeather() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Could not load data");
    const data = await res.json();
    const w = data.current_weather;
    console.log("Temperature: " + w.temperature + " C");
    console.log("Wind: " + w.windspeed + " km/h");
  } catch (err) {
    console.log("Error: " + err.message);
  }
}

getWeather();`,
    tasks: [
      "Build an input that searches by city name",
      "Add a Celsius / Fahrenheit toggle button",
      "Show the forecast for the next 5 days",
    ],
  },
  {
    slug: "mern-ecommerce",
    title: "MERN E-Commerce Store",
    level: "Advanced",
    desc: "Build a full online store with cart, login, payments and orders.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    time: "14 Days",
    image: "",
    videoId: "y66RgYMAgSo",
    overview:
      "A complete shopping app: product pages, a cart, user login with JWT, Stripe payments and saved orders. This is the biggest full-stack project you can show to an employer.",
    learn: [
      "Designing product, user and order data in MongoDB",
      "A REST API with Express and JWT login",
      "Managing the cart and user state with Redux",
      "Taking payments with Stripe",
    ],
    steps: [
      [
        "Plan the data",
        "Decide the fields of Product, User and Order before you write code.",
      ],
      [
        "Build the API",
        "Create Express routes to list products and to sign up and log in users.",
      ],
      [
        "Build the shop pages",
        "Make the product list, product details and Add to cart button in React.",
      ],
      ["Create the cart", "Keep the cart in Redux and calculate the total."],
      ["Add payments", "Connect Stripe so a customer can pay for the cart."],
      [
        "Save and show orders",
        "Store every order in the database and show a My Orders page.",
      ],
    ],
    lang: "Node.js (Mongoose)",
    starter: `const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: String,
    stock: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

// routes: GET /api/products  ->  res.json(await Product.find());`,
    tasks: [
      "Add product categories and a filter",
      "Add a search box for products",
      "Build an admin page where new products can be added",
    ],
  },
  {
    slug: "chat-app",
    title: "Real-Time Chat App",
    level: "Advanced",
    desc: "Create a WhatsApp style chat with live messages and online users.",
    tags: ["React", "Socket.io", "MongoDB"],
    time: "10 Days",
    image: "",
    videoId: "jYB1uxmuCHs",
    overview:
      "A chat app where messages appear instantly without refreshing the page. You will learn real-time communication with Socket.io, login and saving messages.",
    learn: [
      "How WebSockets and Socket.io work",
      "Sending and receiving live events",
      "Login with JWT and protected routes",
      "Saving messages in MongoDB",
    ],
    steps: [
      [
        "Set up the server",
        "Create an Express server and attach Socket.io to it.",
      ],
      [
        "Connect the client",
        "Connect your React app to the server with socket.io-client.",
      ],
      ["Send a message", "Emit a send_message event and show it to everyone."],
      [
        "Add login",
        "Let users sign up and log in so every message has an owner.",
      ],
      [
        "Save the messages",
        "Store messages in MongoDB and load the old ones when a user joins.",
      ],
      [
        "Show who is online",
        "Track connected users and show a green dot next to them.",
      ],
    ],
    lang: "Node.js (Socket.io)",
    starter: `const { Server } = require("socket.io");

const io = new Server(5000, {
  cors: { origin: "http://localhost:5173" },
});

io.on("connection", (socket) => {
  console.log("User connected: " + socket.id);

  socket.on("send_message", (data) => {
    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User left: " + socket.id);
  });
});`,
    tasks: [
      "Show a typing indicator",
      "Add private chat between two users",
      "Let users send images",
    ],
  },
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    level: "Intermediate",
    desc: "Rebuild the Netflix home page with movies from a real API.",
    tags: ["React", "Firebase", "Redux"],
    time: "7 Days",
    image: "",
    videoId: "0WuPoR90I-c",
    overview:
      "A Netflix style website that loads real movies, plays trailers and has sign up and login. It is a great project for your portfolio because it looks impressive.",
    learn: [
      "Fetching data from the TMDB movie API",
      "Building rows of movie cards in React",
      "Login and sign up with Firebase Authentication",
      "Managing user state with Redux Toolkit",
    ],
    steps: [
      [
        "Get an API key",
        "Create a free account on TMDB and copy your API key.",
      ],
      [
        "Build the layout",
        "Make the navbar, the big banner and the rows of movies.",
      ],
      ["Fetch the movies", "Load popular and top rated movies with fetch."],
      [
        "Add Firebase login",
        "Create sign up and login pages with Firebase Authentication.",
      ],
      ["Protect the pages", "Show the movies only to logged in users."],
      ["Deploy", "Put the project online with Firebase Hosting or Vercel."],
    ],
    lang: "React (JSX)",
    starter: `import { useEffect, useState } from "react";

const API_KEY = "YOUR_TMDB_KEY";
const URL = "https://api.themoviedb.org/3/movie/popular?api_key=" + API_KEY;

export default function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setMovies(data.results));
  }, []);

  return (
    <div>
      {movies.map((m) => (
        <img
          key={m.id}
          alt={m.title}
          src={"https://image.tmdb.org/t/p/w200" + m.poster_path}
        />
      ))}
    </div>
  );
}`,
    tasks: [
      "Add a row for each movie category",
      "Play the trailer when a poster is clicked",
      "Add a search box to find movies",
    ],
  },
  {
    slug: "admin-dashboard",
    title: "Admin Dashboard",
    level: "Advanced",
    desc: "Build a professional dashboard with charts, tables and dark mode.",
    tags: ["React", "Material UI", "Charts"],
    time: "8 Days",
    image: "",
    videoId: "wYpCWwD1oz0",
    overview:
      "A modern admin panel with a sidebar, data tables, charts, a calendar and light and dark themes. Companies use dashboards like this every day.",
    learn: [
      "Building a layout with a sidebar and top bar",
      "Showing data in tables and charts",
      "Forms with validation",
      "Light and dark mode with a theme",
    ],
    steps: [
      ["Set up the project", "Create a React app and install Material UI."],
      ["Build the layout", "Make the sidebar, the top bar and the main area."],
      [
        "Add the stat cards",
        "Show totals like sales, users and orders at the top.",
      ],
      ["Add charts", "Show data in a line chart, a bar chart and a pie chart."],
      ["Add a data table", "List the users or orders in a table with search."],
      ["Add dark mode", "Create a theme toggle for light and dark colors."],
    ],
    lang: "React (JSX)",
    starter: `export default function StatCards() {
  const stats = [
    { label: "Sales", value: 1240 },
    { label: "Users", value: 860 },
    { label: "Orders", value: 312 },
  ];

  return (
    <div style={{ display: "flex", gap: 16 }}>
      {stats.map((s) => (
        <div key={s.label} style={{ padding: 20, border: "1px solid #444" }}>
          <h3>{s.value}</h3>
          <p>{s.label}</p>
        </div>
      ))}
    </div>
  );
}`,
    tasks: [
      "Add a calendar page",
      "Add a form to create a new user",
      "Make the sidebar collapse on small screens",
    ],
  },
  {
    slug: "mern-blog",
    title: "MERN Blog App",
    level: "Advanced",
    desc: "A blog where users log in, write, edit and delete their own posts.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    time: "10 Days",
    image: "",
    videoId: "9hoyiyut0lE",
    overview:
      "A complete blog with user accounts, JWT login and full CRUD for posts. Only the owner of a post can change or delete it.",
    learn: [
      "REST API routes for posts",
      "JWT authentication and protected routes",
      "React Router and the Context API",
      "Uploading an image for each post",
    ],
    steps: [
      ["Create the backend", "Set up Express and connect it to MongoDB."],
      ["Build the Post model", "Add a title, a body, an image and an author."],
      ["Add login", "Create signup and login routes that return a JWT."],
      [
        "Write the post routes",
        "Create routes to add, read, edit and delete posts.",
      ],
      [
        "Build the pages",
        "Make the home page, the post page and the write page in React.",
      ],
      ["Protect the actions", "Let only the post owner edit or delete a post."],
    ],
    lang: "Node.js (Express)",
    starter: `const jwt = require("jsonwebtoken");

// Protects routes: only logged in users can pass
function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "Please log in" });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = auth;`,
    tasks: [
      "Add comments under each post",
      "Add categories and a filter",
      "Show a profile page with all posts of one user",
    ],
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    level: "Intermediate",
    desc: "Track income and expenses and see them in charts.",
    tags: ["React", "Node.js", "MongoDB", "Charts"],
    time: "6 Days",
    image: "",
    videoId: "Z40CjC6XnSM",
    overview:
      "A finance dashboard where you add income and expenses, see your balance and view charts of where your money goes. A very practical project that employers like.",
    learn: [
      "Managing a list of transactions in React state",
      "Calculating totals and the balance",
      "Showing data with charts",
      "Saving the data in MongoDB",
    ],
    steps: [
      [
        "Plan the screens",
        "Sketch a form, a list of transactions and a balance box.",
      ],
      [
        "Build the form",
        "Add a title, an amount and a type: income or expense.",
      ],
      [
        "Show the list",
        "Display the transactions and a Delete button for each.",
      ],
      [
        "Calculate the balance",
        "Add the incomes, subtract the expenses and show the result.",
      ],
      ["Add a chart", "Show expenses by category in a doughnut chart."],
      [
        "Save the data",
        "Store the transactions in MongoDB through an Express API.",
      ],
    ],
    lang: "React (JSX)",
    starter: `import { useState } from "react";

export default function Tracker() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  function add() {
    if (!title || !amount) return;
    setItems([...items, { title, amount: Number(amount) }]);
    setTitle("");
    setAmount("");
  }

  const balance = items.reduce((sum, i) => sum + i.amount, 0);

  return (
    <div>
      <h2>Balance: {balance}</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (use - for expense)" />
      <button onClick={add}>Add</button>
      <ul>
        {items.map((i, n) => (
          <li key={n}>{i.title}: {i.amount}</li>
        ))}
      </ul>
    </div>
  );
}`,
    tasks: [
      "Add categories like Food and Travel",
      "Filter the list by month",
      "Save the list in localStorage",
    ],
  },
];

export default projects;
