export const starter = `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`;

export const categories = [
  {
    id: "basics",
    title: "Basics",
    tags: [
      {
        tag: "JSX",
        name: "JSX Syntax",
        what: "JSX looks like HTML but it lives inside JavaScript. A component returns it to show something on the screen.",
        use: "Writing the structure of every React component.",
        react: true,
        code: `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>This is JSX.</p>
    </div>
  );
}`,
        tip: "A component must return one parent element. Wrap extra elements in a div.",
      },
      {
        tag: "{ }",
        name: "JavaScript in JSX",
        what: "Curly braces let you put any JavaScript expression inside JSX.",
        use: "Showing names, prices, results of calculations and dates.",
        react: true,
        code: `function App() {
  const name = "DevDash";
  const price = 20;
  return (
    <div>
      <h2>Welcome to {name}</h2>
      <p>2 + 3 = {2 + 3}</p>
      <p>Total: {price * 2} dollars</p>
    </div>
  );
}`,
      },
      {
        tag: "function Name()",
        name: "Component",
        what: "A component is a function that starts with a capital letter and returns JSX. You can use it like an HTML tag.",
        use: "Building reusable parts like buttons, cards and navbars.",
        react: true,
        code: `function Welcome() {
  return <h3>Welcome to my site!</h3>;
}

function App() {
  return (
    <div>
      <Welcome />
      <Welcome />
    </div>
  );
}`,
        tip: "Component names must start with a capital letter, or React treats them as HTML tags.",
      },
      {
        tag: "props",
        name: "Props",
        what: "Props are values you pass into a component, like attributes on an HTML tag.",
        use: "Making one component show different data, like many product cards.",
        react: true,
        code: `function Card(props) {
  return (
    <div style={{ border: "1px solid orange", padding: 10, margin: 6 }}>
      <h3>{props.title}</h3>
      <p>{props.text}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Card title="HTML" text="The structure of a page." />
      <Card title="CSS" text="The style of a page." />
    </div>
  );
}`,
        tip: "Props are read only. A component must never change its own props.",
      },
      {
        tag: "className / style",
        name: "Styling in JSX",
        what: "Use className instead of class. Inline styles are written as an object with camelCase names.",
        use: "Styling components with a CSS class or a quick inline style.",
        react: true,
        code: `function App() {
  const box = {
    background: "orange",
    color: "black",
    padding: 16,
    borderRadius: 10,
  };
  return (
    <div>
      <p style={box}>Styled with an object</p>
      <p className="note">className links a CSS class</p>
    </div>
  );
}`,
        tip: "background-color becomes backgroundColor in an inline style object.",
      },
      {
        tag: "map()",
        name: "Rendering Lists",
        what: "Use map to turn an array into a list of elements. Each item needs a unique key.",
        use: "Product lists, menus, comments and any data that repeats.",
        react: true,
        code: `function App() {
  const topics = ["HTML", "CSS", "JavaScript", "React"];
  return (
    <ul>
      {topics.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}`,
        tip: "The key helps React track each item. Use an id, not the array index, when you can.",
      },
      {
        tag: "? : and &&",
        name: "Conditional Rendering",
        what: "Show different things depending on a condition, using a ternary or &&.",
        use: "Showing Login or Logout, loading messages and empty states.",
        react: true,
        code: `function App() {
  const loggedIn = true;
  const items = 3;
  return (
    <div>
      <p>{loggedIn ? "Welcome back!" : "Please log in."}</p>
      {items > 0 && <p>You have {items} items.</p>}
    </div>
  );
}`,
        tip: "Change loggedIn to false and run it again to see the other message.",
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
        what: "State is data a component remembers. When it changes, React updates the screen.",
        use: "Counters, toggles, form values and anything that changes over time.",
        react: true,
        code: `function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Add one</button>
    </div>
  );
}`,
        tip: "Never change state directly. Always use the setter function.",
      },
      {
        tag: "onClick",
        name: "Event Handlers",
        what: "Run a function when the user clicks, types or submits. You pass the function, you do not call it.",
        use: "Buttons, menus, likes and every action in an app.",
        react: true,
        code: `function App() {
  const [msg, setMsg] = useState("Waiting...");
  function handleClick() {
    setMsg("Button clicked!");
  }
  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      <p>{msg}</p>
    </div>
  );
}`,
        tip: "Write onClick={handleClick}, not onClick={handleClick()}.",
      },
      {
        tag: "onChange",
        name: "Controlled Input",
        what: "The input value is stored in state, so React always knows what the user typed.",
        use: "Search boxes, login forms and live previews.",
        react: true,
        code: `function App() {
  const [text, setText] = useState("");
  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here"
      />
      <p>You typed: {text}</p>
    </div>
  );
}`,
      },
      {
        tag: "!state",
        name: "Toggle",
        what: "Flip a true or false value to show or hide something.",
        use: "Dropdown menus, modals, dark mode and show password buttons.",
        react: true,
        code: `function App() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} details
      </button>
      {show && <p>Here are the hidden details.</p>}
    </div>
  );
}`,
      },
      {
        tag: "onSubmit",
        name: "Forms",
        what: "Handle a form submit. preventDefault stops the page from reloading.",
        use: "Login, signup, search and contact forms.",
        react: true,
        code: `function App() {
  const [name, setName] = useState("");
  const [sent, setSent] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    setSent("Hello, " + name + "!");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      <button type="submit">Send</button>
      <p>{sent}</p>
    </form>
  );
}`,
      },
      {
        tag: "[...items]",
        name: "Array State",
        what: "To change an array in state, make a new array with the spread operator and never push into the old one.",
        use: "Todo lists, shopping carts and chat messages.",
        react: true,
        code: `function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  function add() {
    if (!text.trim()) return;
    setItems([...items, text.trim()]);
    setText("");
  }
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
      <button onClick={add}>Add</button>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}`,
        tip: "setItems([...items, newItem]) copies the old items and adds one more.",
      },
    ],
  },

  {
    id: "hooks",
    title: "Hooks",
    tags: [
      {
        tag: "useEffect",
        name: "Effect with Cleanup",
        what: "useEffect runs code after the component shows on the screen. The returned function cleans up.",
        use: "Timers, event listeners and anything outside of React.",
        react: true,
        code: `function App() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <h2>Seconds: {seconds}</h2>;
}`,
        tip: "The empty array [] means the effect runs only once, when the component first appears.",
      },
      {
        tag: "[dependency]",
        name: "Effect Dependencies",
        what: "The array at the end tells useEffect when to run again: whenever a value in it changes.",
        use: "Reacting to a changing value, like saving or searching when it changes.",
        react: true,
        code: `function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Not changed yet");
  useEffect(() => {
    if (count > 0) setMessage("Count changed to " + count);
  }, [count]);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <p>{message}</p>
    </div>
  );
}`,
      },
      {
        tag: "useRef",
        name: "Ref",
        what: "A ref holds a reference to a DOM element or a value that does not cause a re-render.",
        use: "Focusing an input, scrolling to an element and reading the DOM.",
        react: true,
        code: `function App() {
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} placeholder="Click the button" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
    </div>
  );
}`,
      },
      {
        tag: "useMemo",
        name: "Memoized Value",
        what: "useMemo remembers the result of a calculation and only redoes it when its inputs change.",
        use: "Heavy calculations, filtering big lists and sorting data.",
        react: true,
        code: `function App() {
  const [n, setN] = useState(5);
  const factorial = useMemo(() => {
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  }, [n]);
  return (
    <div>
      <button onClick={() => setN(n + 1)}>Increase n</button>
      <p>{n}! = {factorial}</p>
    </div>
  );
}`,
      },
      {
        tag: "useContext",
        name: "Context",
        what: "Context shares a value with many components without passing props through every level.",
        use: "Themes, the logged in user and the language of the app.",
        react: true,
        code: `const ThemeContext = createContext("dark");

function Label() {
  const theme = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}

function App() {
  return (
    <ThemeContext.Provider value="orange">
      <Label />
    </ThemeContext.Provider>
  );
}`,
        tip: "Label never receives a prop, yet it can read the value from the Provider above it.",
      },
    ],
  },

  {
    id: "structure",
    title: "Data & Structure",
    tags: [
      {
        tag: "fetch + useEffect",
        name: "Loading Data",
        what: "Load data from the internet when the component first appears, and show loading and error states.",
        use: "Weather apps, product lists and every app that uses an API.",
        react: true,
        code: `function App() {
  const [temp, setTemp] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=31.55&longitude=74.34&current_weather=true")
      .then((res) => res.json())
      .then((data) => setTemp(data.current_weather.temperature))
      .catch((err) => setError(err.message));
  }, []);
  if (error) return <p>Error: {error}</p>;
  if (temp === null) return <p>Loading...</p>;
  return <h2>Lahore: {temp} C</h2>;
}`,
        tip: "This needs an internet connection.",
      },
      {
        tag: "lift state up",
        name: "Sharing State",
        what: "When two components need the same data, keep the state in their parent and pass it down as props.",
        use: "A filter that controls a list, or a form that updates a preview.",
        react: true,
        code: `function Display({ count }) {
  return <h3>Count is {count}</h3>;
}

function Buttons({ onAdd }) {
  return <button onClick={onAdd}>Add one</button>;
}

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Display count={count} />
      <Buttons onAdd={() => setCount(count + 1)} />
    </div>
  );
}`,
      },
      {
        tag: "children",
        name: "Children Prop",
        what: "Whatever you put between a component's opening and closing tags arrives as props.children.",
        use: "Wrappers like cards, modals and page layouts.",
        react: true,
        code: `function Box({ children }) {
  return (
    <div style={{ border: "2px solid orange", padding: 12 }}>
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
      {
        tag: "useSomething",
        name: "Custom Hook",
        what: "A custom hook is your own function that starts with use and reuses state logic.",
        use: "Sharing the same logic between many components, like a counter or a form.",
        react: true,
        code: `function useCounter(start) {
  const [count, setCount] = useState(start);
  const add = () => setCount(count + 1);
  const reset = () => setCount(start);
  return { count, add, reset };
}

function App() {
  const { count, add, reset } = useCounter(0);
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={add}>Add</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
        tip: "A custom hook must start with the word use.",
      },
    ],
  },
];

export const mistakes = [
  "Starting a component name with a small letter, so React treats it as an HTML tag.",
  "Using class instead of className in JSX.",
  "Changing state directly instead of using the setter function.",
  "Writing onClick={handleClick()} which runs the function right away instead of on click.",
  "Forgetting the key prop when rendering a list with map.",
  "Returning two elements without one parent element around them.",
  "Calling hooks inside loops or if statements. Always call them at the top of a component.",
];

export const practice = [
  "Build a counter with Add, Subtract and Reset buttons.",
  "Make a todo list where you can add and delete tasks.",
  "Create a Card component and show three cards from an array with map.",
  "Build a dark mode toggle button that changes the page color.",
  "Fetch the weather of your city and show it with loading and error messages.",
];
