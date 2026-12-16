export const starter = `npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

# Then open the link shown in the terminal (usually http://localhost:5173)
# Your code lives in src/App.jsx and src/main.jsx`;

export const categories = [
    {
        id: "basics",
        title: "Components & JSX",
        tags: [
            {
                tag: "<App />",
                name: "Component",
                what: "A component is a JavaScript function that returns HTML-like code (JSX). Its name must start with a capital letter.",
                use: "Every part of a React app is a component: navbar, card, button, page.",
                react: true,
                code: `function App() {
  return <h2>Hello from a component!</h2>;
}

export default App;`,
                tip: "Think of components as your own custom HTML tags.",
            },
            {
                tag: "{ }",
                name: "JSX Expressions",
                what: "Inside JSX, curly braces let you use any JavaScript value or calculation.",
                use: "Showing names, prices, counts and results inside your page.",
                react: true,
                code: `function App() {
  const name = "Ali";
  const lessons = 12;

  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You finished {lessons} lessons. Next: {lessons + 1}</p>
    </div>
  );
}`,
                tip: "A component must return one parent element. Use <> </> (a fragment) if you do not want an extra div.",
            },
            {
                tag: "className / style",
                name: "Styling",
                what: "Use className instead of class. Inline style takes a JavaScript object with camelCase names.",
                use: "Applying your CSS classes and quick inline styles.",
                react: true,
                code: `function App() {
  const box = {
    padding: 14,
    borderRadius: 10,
    background: "#ff9500",
    color: "#000",
    fontWeight: 700,
  };

  return <div style={box}>Styled with a JS object</div>;
}`,
                tip: "background-color becomes backgroundColor. class becomes className.",
            },
            {
                tag: "props",
                name: "Props",
                what: "Props are inputs you pass to a component, just like HTML attributes. They let one component be reused with different data.",
                use: "Reusable cards, buttons and list items.",
                react: true,
                code: `function Card({ title, level }) {
  return (
    <div style={{ border: "1px solid #3a4050", padding: 12, borderRadius: 8, marginBottom: 8 }}>
      <strong>{title}</strong> <span>({level})</span>
    </div>
  );
}

function App() {
  return (
    <div>
      <Card title="HTML" level="Beginner" />
      <Card title="React" level="Intermediate" />
    </div>
  );
}`,
                tip: "Props are read-only. A component must never change its own props.",
            },
            {
                tag: "children",
                name: "Children",
                what: "Whatever you write between a component's opening and closing tags arrives as props.children.",
                use: "Wrapper components like Card, Modal and Layout.",
                react: true,
                code: `function Box({ children }) {
  return (
    <div style={{ border: "2px dashed #ff9500", padding: 14, borderRadius: 10 }}>
      {children}
    </div>
  );
}

function App() {
  return (
    <Box>
      <h3>Inside the box</h3>
      <p>Any content can go here.</p>
    </Box>
  );
}`,
            },
        ],
    },

    {
        id: "lists",
        title: "Lists & Conditions",
        tags: [
            {
                tag: ".map() + key",
                name: "Rendering Lists",
                what: "Use map() to turn an array into a list of elements. Each item needs a unique key.",
                use: "Product lists, lessons, comments and menus.",
                react: true,
                code: `function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <ul>
      {skills.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}`,
                tip: "key helps React track items. Use a unique id, not the index, when the list can change.",
            },
            {
                tag: "&&  and  ? :",
                name: "Conditional Rendering",
                what: "Show or hide parts of the UI depending on a condition. Use && for show/hide and the ternary for either/or.",
                use: "Login/logout buttons, loading messages and dropdowns.",
                react: true,
                code: `import { useState } from "react";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} answer
      </button>
      {open && <p>2 + 2 = 4</p>}
    </div>
  );
}`,
            },
            {
                tag: ".filter()",
                name: "Search Filter",
                what: "Combine state and filter() to build a live search box.",
                use: "Search bars on shops, lessons and lists.",
                react: true,
                code: `import { useState } from "react";

const all = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"];

function App() {
  const [q, setQ] = useState("");
  const shown = all.filter((x) => x.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." />
      <ul>
        {shown.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}`,
            },
        ],
    },

    {
        id: "state",
        title: "State & Events",
        tags: [
            {
                tag: "useState",
                name: "State",
                what: "State is data that can change. When you update it with the setter function, React re-renders the component.",
                use: "Counters, form values, toggles and anything that changes on screen.",
                react: true,
                code: `import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
                tip: "Never change state directly (count = 5). Always use the setter (setCount).",
            },
            {
                tag: "onClick",
                name: "Events",
                what: "Handle clicks and other events with props like onClick, onChange and onSubmit. Pass a function, do not call it.",
                use: "Every interactive button and field.",
                react: true,
                code: `import { useState } from "react";

function App() {
  const [msg, setMsg] = useState("Pick a language");
  const pick = (lang) => setMsg("You picked " + lang);

  return (
    <div>
      <button onClick={() => pick("HTML")}>HTML</button>
      <button onClick={() => pick("CSS")}>CSS</button>
      <p>{msg}</p>
    </div>
  );
}`,
                tip: "onClick={pick('HTML')} runs immediately. Use onClick={() => pick('HTML')}.",
            },
            {
                tag: "value + onChange",
                name: "Controlled Input",
                what: "React keeps the input value in state. The input shows the state and updates it on every key press.",
                use: "Forms, live previews and validations.",
                react: true,
                code: `import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
      />
      <p>Hello, {name || "stranger"}!</p>
    </div>
  );
}`,
            },
            {
                tag: "onSubmit",
                name: "Forms & Lists in State",
                what: "Store an array in state and add to it by creating a new array with the spread operator.",
                use: "Todo lists, comments and shopping carts.",
                react: true,
                code: `import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState(["Learn JSX"]);

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, text]);
    setText("");
  };

  return (
    <div>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}`,
                tip: "Do not use todos.push(). Create a new array: [...todos, text].",
            },
        ],
    },

    {
        id: "hooks",
        title: "Hooks",
        tags: [
            {
                tag: "useEffect",
                name: "Effect + Cleanup",
                what: "useEffect runs code after the component appears on screen. Return a function to clean up (stop timers, remove listeners).",
                use: "Timers, API calls and event listeners.",
                react: true,
                code: `import { useState, useEffect } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <h2>Seconds: {seconds}</h2>;
}`,
                tip: "The empty array [] means: run only once, when the component first appears.",
            },
            {
                tag: "[dependency]",
                name: "Effect Dependencies",
                what: "Put values in the dependency array. The effect runs again every time one of them changes.",
                use: "Reacting to changes: re-fetching data, saving values, updating titles.",
                react: true,
                code: `import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Click the button");

  useEffect(() => {
    if (count > 0) setMessage("Count changed to " + count);
  }, [count]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <p>{message}</p>
    </div>
  );
}`,
            },
            {
                tag: "useRef",
                name: "Refs",
                what: "A ref gives you direct access to a DOM element, or stores a value that does not trigger a re-render.",
                use: "Focusing inputs, playing videos and measuring elements.",
                react: true,
                code: `import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  return (
    <div>
      <input ref={inputRef} placeholder="Type here" />
      <button onClick={() => inputRef.current.focus()}>Focus the input</button>
    </div>
  );
}`,
            },
            {
                tag: "createContext",
                name: "Context",
                what: "Context shares a value with many components without passing props through every level.",
                use: "Theme, logged-in user and language.",
                react: true,
                code: `import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function Label() {
  const theme = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Label />
    </ThemeContext.Provider>
  );
}`,
            },
            {
                tag: "useSomething()",
                name: "Custom Hook",
                what: "A custom hook is your own function that starts with use and reuses logic with other hooks inside.",
                use: "Sharing the same logic (toggle, form, fetch) between components.",
                react: true,
                code: `import { useState } from "react";

function useToggle(start = false) {
  const [on, setOn] = useState(start);
  const toggle = () => setOn((v) => !v);
  return [on, toggle];
}

function App() {
  const [dark, toggleDark] = useToggle();

  return (
    <button onClick={toggleDark}>Dark mode: {dark ? "ON" : "OFF"}</button>
  );
}`,
            },
        ],
    },

    {
        id: "apps",
        title: "Real Apps",
        tags: [
            {
                tag: "props down, events up",
                name: "Lifting State Up",
                what: "When two components need the same data, keep the state in their common parent and pass it down as props.",
                use: "Cart count in the navbar, selected item in a list and detail view.",
                react: true,
                code: `import { useState } from "react";

function Counter({ count, onAdd }) {
  return <button onClick={onAdd}>Add ({count})</button>;
}

function Total({ count }) {
  return <p>Total clicks: {count}</p>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Counter count={count} onAdd={() => setCount(count + 1)} />
      <Total count={count} />
    </div>
  );
}`,
            },
            {
                tag: "fetch + useEffect",
                name: "Load Data",
                what: "Fetch data inside useEffect, keep it in state and show a loading message until it arrives.",
                use: "Weather apps, product lists and anything that comes from an API.",
                react: true,
                code: `import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users?_limit=4")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
                tip: "This one needs internet. Always show a loading state while data is on its way.",
            },
            {
                tag: "localStorage",
                name: "Save State in Browser",
                what: "Read the saved value as the starting state, and save it again in useEffect whenever it changes.",
                use: "Remembering dark mode, todos and progress after a refresh.",
                noPreview: true,
                lang: "JSX",
                code: `import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState(
    () => localStorage.getItem("name") || ""
  );

  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  return (
    <input value={name} onChange={(e) => setName(e.target.value)} />
  );
}`,
                tip: "Try this in your own project. The Result box cannot use localStorage.",
            },
            {
                tag: "import / export",
                name: "Component Files",
                what: "Put each component in its own file, export it, and import it where you need it.",
                use: "Keeping a real project clean and organised.",
                noPreview: true,
                lang: "JSX",
                code: `// src/components/Button.jsx
function Button({ text }) {
  return <button>{text}</button>;
}
export default Button;

// src/App.jsx
import Button from "./components/Button";

function App() {
  return <Button text="Click me" />;
}
export default App;`,
                tip: "One component per file, with a capital first letter in the file name.",
            },
            {
                tag: "react-router-dom",
                name: "Multiple Pages",
                what: "React Router lets one React app have many pages with different URLs, without reloading.",
                use: "Home, About, Login and Dashboard pages in the same app.",
                noPreview: true,
                lang: "JSX",
                code: `// npm install react-router-dom
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2>Home page</h2>} />
        <Route path="/about" element={<h2>About page</h2>} />
      </Routes>
    </BrowserRouter>
  );
}`,
                tip: "Use Link instead of <a> so the page does not reload.",
            },
        ],
    },
];

export const mistakes = [
    "Starting a component name with a small letter (it must be App, not app).",
    "Changing state directly instead of using the setter function.",
    "Using class instead of className.",
    "Forgetting the key when rendering a list with map().",
    "Writing onClick={fn()} instead of onClick={() => fn()}.",
    "Returning two sibling elements without a parent or fragment.",
    "Forgetting the dependency array in useEffect (can cause an infinite loop).",
    "Changing an array or object in state directly (use a new copy with spread).",
];

export const practice = [
    "Build a counter with +, - and Reset buttons.",
    "Make a todo list where you can add and delete tasks.",
    "Fetch users from a public API and add a search box.",
    "Create a dark mode toggle and save it in localStorage.",
];