// 8 guides in ek file mein: MySQL, TypeScript, Tailwind, Git, GitHub, Next.js, Firebase, Postman
// Har guide: { id, title, accent, tag, lang, lead, intro, starter..., categories, mistakes, practice }

/* ===================================================== MYSQL */
export const mysql = {
    id: "mysql",
    title: "MySQL",
    accent: "Essentials",
    tag: "LEARN MYSQL",
    lang: "SQL",
    lead: "Store data in tables and talk to it with SQL: create tables, add and read data, filter, join tables and connect MySQL to Node.js.",
    intro: {
        title: "Why Learn SQL?",
        text: "MySQL is a relational database. Data lives in tables (like Excel sheets) and tables are linked to each other. SQL is the language you use to ask questions.",
        bullets: [
            "Great when your data has a clear structure: users, orders, products.",
            "Run the commands in MySQL Workbench, phpMyAdmin or the mysql terminal.",
            "SQL keywords are written in CAPITALS by habit, but it works in small letters too.",
        ],
    },
    starterTitle: "Open MySQL and Make a Database",
    starterText: "Install MySQL Community Server (or XAMPP), then run these lines one by one.",
    starterLang: "Terminal + SQL",
    starter: `mysql -u root -p

CREATE DATABASE devdash;
USE devdash;
SHOW TABLES;`,
    categories: [
        {
            id: "basics",
            title: "Tables & Data Types",
            tags: [
                {
                    tag: "CREATE TABLE",
                    name: "Create a Table",
                    what: "A table has columns (fields) and rows (records). Each column has a data type, and every table needs a PRIMARY KEY.",
                    use: "The first step of every database: students, products, orders.",
                    code: `CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT,
  city VARCHAR(40) DEFAULT 'Lahore'
);

DESCRIBE students;`,
                    out: `+-------+-------------+------+-----+---------+----------------+
| Field | Type        | Null | Key | Default | Extra          |
+-------+-------------+------+-----+---------+----------------+
| id    | int         | NO   | PRI | NULL    | auto_increment |
| name  | varchar(50) | NO   |     | NULL    |                |
| age   | int         | YES  |     | NULL    |                |
| city  | varchar(40) | YES  |     | Lahore  |                |
+-------+-------------+------+-----+---------+----------------+`,
                    tip: "AUTO_INCREMENT gives every new row the next id automatically.",
                },
                {
                    tag: "INT VARCHAR DATE",
                    name: "Common Data Types",
                    what: "Pick the type that fits your data. It saves space and stops wrong values.",
                    use: "Designing columns correctly.",
                    lang: "Cheat sheet",
                    code: `INT            whole numbers        (age, quantity)
DECIMAL(10,2)  exact money values   (price 199.99)
VARCHAR(100)   short text           (name, email)
TEXT           long text            (description)
BOOLEAN        true / false         (is_active)
DATE           2026-11-03
DATETIME       2026-11-03 14:30:00  (created_at)`,
                },
                {
                    tag: "NOT NULL / UNIQUE",
                    name: "Constraints",
                    what: "Constraints are rules for a column. NOT NULL means a value is required, UNIQUE blocks duplicates, DEFAULT sets a starting value.",
                    use: "Keeping bad data out, like two users with the same email.",
                    code: `CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'student',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`,
                    tip: "Never store plain passwords. Store a hash (bcrypt) in the password column.",
                },
            ],
        },
        {
            id: "crud",
            title: "CRUD Commands",
            tags: [
                {
                    tag: "INSERT",
                    name: "Add Data",
                    what: "Adds a new row. List the columns, then the values in the same order.",
                    use: "Signup, new product, new order.",
                    code: `INSERT INTO students (name, age, city)
VALUES ('Ali', 20, 'Lahore');

INSERT INTO students (name, age, city) VALUES
  ('Sara', 22, 'Karachi'),
  ('Ahmed', 19, 'Lahore');`,
                    out: `Query OK, 3 rows affected`,
                },
                {
                    tag: "SELECT",
                    name: "Read Data",
                    what: "SELECT chooses columns and FROM chooses the table. * means all columns.",
                    use: "Every list and detail page.",
                    code: `SELECT * FROM students;

SELECT name, city FROM students;`,
                    out: `+----+-------+------+---------+
| id | name  | age  | city    |
+----+-------+------+---------+
|  1 | Ali   |   20 | Lahore  |
|  2 | Sara  |   22 | Karachi |
|  3 | Ahmed |   19 | Lahore  |
+----+-------+------+---------+`,
                },
                {
                    tag: "UPDATE",
                    name: "Change Data",
                    what: "Changes values in existing rows. Always add WHERE, or every row will change.",
                    use: "Edit profile, change a price.",
                    code: `UPDATE students
SET city = 'Islamabad', age = 21
WHERE name = 'Ali';`,
                    out: `Query OK, 1 row affected`,
                    tip: "Run a SELECT with the same WHERE first, to see which rows you are about to change.",
                },
                {
                    tag: "DELETE",
                    name: "Remove Data",
                    what: "Deletes rows that match WHERE. Without WHERE it deletes the whole table content.",
                    use: "Delete an account, remove an order.",
                    code: `DELETE FROM students
WHERE id = 3;`,
                    out: `Query OK, 1 row affected`,
                    tip: "DELETE without WHERE removes all rows. Be careful.",
                },
            ],
        },
        {
            id: "filter",
            title: "Filtering & Summaries",
            tags: [
                {
                    tag: "WHERE",
                    name: "Filter Rows",
                    what: "WHERE keeps only rows that match. Combine rules with AND, OR, and use IN, BETWEEN and LIKE.",
                    use: "Search, filters and permissions.",
                    code: `SELECT * FROM students WHERE age >= 20;
SELECT * FROM students WHERE city = 'Lahore' AND age < 21;
SELECT * FROM students WHERE city IN ('Lahore', 'Karachi');
SELECT * FROM students WHERE age BETWEEN 18 AND 22;
SELECT * FROM students WHERE name LIKE 'A%';`,
                    tip: "LIKE 'A%' means starts with A. '%li' means ends with li. '%a%' means contains a.",
                },
                {
                    tag: "ORDER BY / LIMIT",
                    name: "Sort & Limit",
                    what: "ORDER BY sorts results (ASC small to big, DESC big to small). LIMIT and OFFSET make pages.",
                    use: "Newest first, top 10 and pagination.",
                    code: `SELECT * FROM students ORDER BY age DESC;

SELECT * FROM students ORDER BY name ASC LIMIT 5;

-- page 2 with 5 per page
SELECT * FROM students LIMIT 5 OFFSET 5;`,
                },
                {
                    tag: "COUNT SUM AVG",
                    name: "Aggregate Functions",
                    what: "Calculate one result from many rows: COUNT, SUM, AVG, MIN and MAX.",
                    use: "Totals, averages and statistics.",
                    code: `SELECT COUNT(*) AS total FROM students;
SELECT AVG(age) AS average_age FROM students;
SELECT MAX(age) AS oldest FROM students;`,
                    out: `+-------+
| total |
+-------+
|     3 |
+-------+`,
                },
                {
                    tag: "GROUP BY / HAVING",
                    name: "Group Results",
                    what: "GROUP BY makes one result per group (like per city). HAVING filters the groups.",
                    use: "Reports like students per city or sales per month.",
                    code: `SELECT city, COUNT(*) AS total
FROM students
GROUP BY city
HAVING total >= 1
ORDER BY total DESC;`,
                    out: `+---------+-------+
| city    | total |
+---------+-------+
| Lahore  |     2 |
| Karachi |     1 |
+---------+-------+`,
                    tip: "WHERE filters rows before grouping. HAVING filters after grouping.",
                },
            ],
        },
        {
            id: "relations",
            title: "Relations & Joins",
            tags: [
                {
                    tag: "FOREIGN KEY",
                    name: "Link Two Tables",
                    what: "A foreign key stores the id of a row from another table. This is how tables are connected.",
                    use: "Orders that belong to users, comments that belong to posts.",
                    code: `CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(60),
  student_id INT,
  FOREIGN KEY (student_id) REFERENCES students(id)
);

INSERT INTO courses (title, student_id) VALUES ('HTML Basics', 1);`,
                    tip: "One student can have many courses. This is called a one-to-many relation.",
                },
                {
                    tag: "INNER JOIN",
                    name: "Join Tables",
                    what: "JOIN combines rows from two tables where the linked columns match.",
                    use: "Showing an order together with the customer name.",
                    code: `SELECT students.name, courses.title
FROM students
INNER JOIN courses ON courses.student_id = students.id;`,
                    out: `+------+-------------+
| name | title       |
+------+-------------+
| Ali  | HTML Basics |
+------+-------------+`,
                },
                {
                    tag: "LEFT JOIN",
                    name: "Keep All Left Rows",
                    what: "LEFT JOIN keeps every row of the first table, even if there is no match in the second one.",
                    use: "Finding students who have no course yet.",
                    code: `SELECT students.name, courses.title
FROM students
LEFT JOIN courses ON courses.student_id = students.id
WHERE courses.id IS NULL;`,
                },
            ],
        },
        {
            id: "more",
            title: "Going Further",
            tags: [
                {
                    tag: "CREATE INDEX",
                    name: "Indexes",
                    what: "An index makes searches on a column much faster, like the index of a book.",
                    use: "Columns you search or join on often (email, user_id).",
                    code: `CREATE INDEX idx_city ON students (city);

SHOW INDEX FROM students;`,
                    tip: "Too many indexes slow down INSERT and UPDATE. Add them only where needed.",
                },
                {
                    tag: "mysql2",
                    name: "Use MySQL from Node.js",
                    what: "The mysql2 package lets your Express server run SQL queries. Always pass values with ? placeholders.",
                    use: "Connecting your backend to a MySQL database.",
                    lang: "JavaScript",
                    code: `// npm install mysql2
const mysql = require("mysql2/promise");

async function main() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "devdash",
  });

  const [rows] = await db.query("SELECT * FROM students WHERE city = ?", ["Lahore"]);
  console.log(rows);
}

main();`,
                    tip: "Never put user input directly into the SQL text. Placeholders (?) protect you from SQL injection.",
                },
            ],
        },
    ],
    mistakes: [
        "Using UPDATE or DELETE without WHERE.",
        "Forgetting the semicolon at the end of a command.",
        "Storing plain text passwords.",
        "Joining tables without the ON condition (you get every possible combination).",
        "Building SQL by joining user input into the text (SQL injection).",
        "Using SELECT * on huge tables when you only need two columns.",
    ],
    practice: [
        "Create a students table and insert 5 rows.",
        "Find students older than 18 from Lahore, sorted by name.",
        "Create a courses table and show every student with their course using JOIN.",
        "Count how many students live in each city.",
        "Connect Node.js to MySQL and show the students on a web page.",
    ],
};

/* ===================================================== TYPESCRIPT */
export const typescript = {
    id: "typescript",
    title: "TypeScript",
    accent: "Essentials",
    tag: "LEARN TYPESCRIPT",
    lang: "TypeScript",
    lead: "JavaScript with types. Learn the core ideas that catch mistakes before you run your code, and how to use them in React.",
    intro: {
        title: "Why TypeScript?",
        text: "TypeScript checks your code while you type it. If you pass a number where text is expected, your editor shows a red line immediately, not a crash later.",
        bullets: [
            "It is a superset of JavaScript: all JavaScript you know still works.",
            "Browsers cannot run it, so it is compiled to normal JavaScript.",
            "Vite and React support it with the react-ts template (files end in .ts and .tsx).",
        ],
    },
    starterTitle: "Try TypeScript",
    starterText: "Install the compiler, create a file, and compile it.",
    starterLang: "Terminal",
    starter: `npm install -D typescript
npx tsc --init

# create hello.ts, then compile and run:
npx tsc hello.ts
node hello.js

# or start a React + TypeScript project:
npm create vite@latest my-app -- --template react-ts`,
    categories: [
        {
            id: "basics",
            title: "Types Basics",
            tags: [
                {
                    tag: ": string  : number",
                    name: "Basic Types",
                    what: "Add a type after the variable name. TypeScript then refuses wrong values.",
                    use: "Preventing bugs like adding a number to text by mistake.",
                    code: `let name: string = "Ali";
let age: number = 20;
let isStudent: boolean = true;

age = "twenty";   // Error: Type 'string' is not assignable to type 'number'`,
                    out: `error TS2322: Type 'string' is not assignable to type 'number'.`,
                    tip: "You often do not need to write the type. let age = 20 is already known as number (type inference).",
                },
                {
                    tag: "string[]",
                    name: "Arrays & Tuples",
                    what: "Type arrays with type[]. A tuple is an array with a fixed length and a fixed type at each position.",
                    use: "Lists of names, scores and pairs like [name, age].",
                    code: `const skills: string[] = ["HTML", "CSS"];
const scores: number[] = [90, 85];

skills.push(10);   // Error: number is not a string

const person: [string, number] = ["Ali", 20];`,
                },
                {
                    tag: "any / unknown",
                    name: "any vs unknown",
                    what: "any turns off type checking and hides bugs. unknown is safer: you must check the type before using the value.",
                    use: "Values whose type you do not know yet, like API data.",
                    code: `let a: any = "hello";
a.foo.bar();           // no error here, but crashes when running

let b: unknown = "hello";
// b.toUpperCase();    // Error: you must check first
if (typeof b === "string") {
  console.log(b.toUpperCase());
}`,
                    tip: "Avoid any. Using it too much removes the benefit of TypeScript.",
                },
            ],
        },
        {
            id: "shapes",
            title: "Objects & Functions",
            tags: [
                {
                    tag: "interface",
                    name: "Interface",
                    what: "An interface describes the shape of an object: which fields it has and their types. A ? makes a field optional.",
                    use: "Users, products, props, API responses.",
                    code: `interface User {
  id: number;
  name: string;
  email?: string;       // optional
  readonly role: string; // cannot be changed
}

const user: User = { id: 1, name: "Ali", role: "student" };
user.role = "admin";    // Error: read-only property`,
                },
                {
                    tag: "type",
                    name: "Type Alias",
                    what: "type gives a name to any type. It works like interface for objects, and also for unions and other shapes.",
                    use: "Naming types you reuse in many places.",
                    code: `type Point = { x: number; y: number };
type ID = number | string;

const p: Point = { x: 10, y: 20 };
const userId: ID = "abc123";`,
                    tip: "Simple rule: use interface for objects, type for everything else. Both are fine for objects.",
                },
                {
                    tag: "(a: number): number",
                    name: "Typed Functions",
                    what: "Type the parameters and the return value. Optional parameters use ? and defaults work as usual.",
                    use: "Making sure functions get and return the right data.",
                    code: `function add(a: number, b: number): number {
  return a + b;
}

const greet = (name: string, title?: string): string => {
  return "Hello, " + (title ? title + " " : "") + name;
};

add(2, "3");   // Error: string is not a number`,
                },
            ],
        },
        {
            id: "advanced",
            title: "Useful Features",
            tags: [
                {
                    tag: "A | B",
                    name: "Union & Literal Types",
                    what: "A union allows one of several types. Literal types allow only exact values.",
                    use: "Status values, button sizes, roles.",
                    code: `type Status = "loading" | "success" | "error";

let state: Status = "loading";
state = "done";   // Error: not one of the three values

function show(id: number | string) {
  if (typeof id === "string") return id.toUpperCase();
  return id.toFixed(0);
}`,
                },
                {
                    tag: "<T>",
                    name: "Generics",
                    what: "Generics let one function or type work with many types while staying safe. T is a placeholder for the real type.",
                    use: "Reusable helpers, API responses, React useState.",
                    code: `function first<T>(items: T[]): T {
  return items[0];
}

const n = first([1, 2, 3]);        // number
const s = first(["a", "b"]);       // string

interface ApiResponse<T> {
  data: T;
  error?: string;
}`,
                },
                {
                    tag: "Partial Pick Omit",
                    name: "Utility Types",
                    what: "Built-in helpers that create new types from existing ones.",
                    use: "Update forms, public versions of a user, and so on.",
                    code: `interface User {
  id: number;
  name: string;
  email: string;
}

type UserUpdate = Partial<User>;         // all fields optional
type UserCard = Pick<User, "id" | "name">; // only these fields
type NewUser = Omit<User, "id">;         // everything except id`,
                },
            ],
        },
        {
            id: "react",
            title: "TypeScript + React",
            tags: [
                {
                    tag: "props",
                    name: "Typed Props",
                    what: "Describe the props of a component with an interface. Wrong or missing props show an error right away.",
                    use: "Every React component in a TypeScript project.",
                    lang: "TSX",
                    code: `interface CardProps {
  title: string;
  level: "Beginner" | "Intermediate";
  onOpen?: () => void;
}

function Card({ title, level, onOpen }: CardProps) {
  return <button onClick={onOpen}>{title} ({level})</button>;
}

// <Card title="React" level="Expert" />   -> Error`,
                },
                {
                    tag: "useState<T>",
                    name: "Typed State",
                    what: "TypeScript guesses the state type from the starting value. For null or empty arrays, write the type yourself.",
                    use: "State that starts empty and gets data later.",
                    lang: "TSX",
                    code: `import { useState } from "react";

interface Todo { id: number; text: string; }

function App() {
  const [count, setCount] = useState(0);              // number
  const [todos, setTodos] = useState<Todo[]>([]);     // array of Todo
  const [user, setUser] = useState<string | null>(null);

  return <p>{count}</p>;
}`,
                },
                {
                    tag: "ChangeEvent",
                    name: "Typed Events",
                    what: "Events have their own types. Your editor will suggest them if you hover over the handler.",
                    use: "Forms and inputs.",
                    lang: "TSX",
                    code: `import { useState, ChangeEvent, FormEvent } from "react";

function Form() {
  const [name, setName] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement>) => setName(e.target.value);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(name);
  };

  return (
    <form onSubmit={onSubmit}>
      <input value={name} onChange={onChange} />
    </form>
  );
}`,
                    tip: "Tip: write the handler inline first, then hover over e in VS Code to see its type.",
                },
            ],
        },
    ],
    mistakes: [
        "Using any everywhere instead of real types.",
        "Ignoring red lines in the editor and running the code anyway.",
        "Writing types for things TypeScript can already guess.",
        "Forgetting that types disappear after compiling (they do not exist at runtime).",
        "Using as to force a type instead of checking the value.",
        "Learning TypeScript before understanding JavaScript.",
    ],
    practice: [
        "Convert a small JavaScript file to TypeScript and fix every error.",
        "Create an interface for a product and write a function that prints it.",
        "Make a Status type with three values and use it in a function.",
        "Create a React + TypeScript project and type the props of two components.",
    ],
};

/* ===================================================== TAILWIND (live preview) */
export const tailwind = {
    id: "tailwind",
    title: "Tailwind CSS",
    accent: "Essentials",
    tag: "LEARN TAILWIND",
    lang: "HTML",
    lead: "Style your pages with small utility classes instead of writing CSS files. Every example runs live: change a class in your own editor and see the difference.",
    intro: {
        title: "How Tailwind Thinks",
        text: "Instead of naming a class and writing CSS for it, you put small classes directly on the element. Each class does exactly one thing.",
        bullets: [
            "p-4 means padding, text-xl means large text, bg-orange-500 means an orange background.",
            "Prefixes add conditions: hover:, md: (medium screens and up), dark:.",
            "Learn normal CSS first. Tailwind is just a faster way of writing it.",
        ],
    },
    starterTitle: "Install Tailwind in Vite",
    starterText: "Add Tailwind to a Vite project in three small steps.",
    starterLang: "Terminal + code",
    starter: `npm install tailwindcss @tailwindcss/vite

// vite.config.js
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwindcss()],
});

/* src/index.css (first line) */
@import "tailwindcss";`,
    categories: [
        {
            id: "basics",
            title: "Spacing, Colors & Text",
            tags: [
                {
                    tag: "p-4  m-2",
                    name: "Padding & Margin",
                    what: "p is padding and m is margin. The number is a size step (4 = 1rem = 16px). Add x, y, t, b, l or r for one direction.",
                    use: "Space inside and around every element.",
                    tw: true,
                    code: `<div class="p-6 m-3 bg-orange-500 text-black rounded-lg">
  p-6 padding, m-3 margin
</div>
<div class="px-8 py-2 mt-4 bg-slate-700 text-white rounded">
  px-8 (left and right), py-2 (top and bottom)
</div>`,
                    tip: "px-4 = left and right, py-2 = top and bottom, mt-4 = margin-top.",
                },
                {
                    tag: "bg-  text-",
                    name: "Colors",
                    what: "bg- sets the background and text- sets the text color. Colors have shades from 50 (very light) to 950 (very dark).",
                    use: "Brand colors, buttons, alerts.",
                    tw: true,
                    code: `<div class="flex gap-2">
  <div class="bg-red-500 text-white p-3 rounded">red-500</div>
  <div class="bg-green-600 text-white p-3 rounded">green-600</div>
  <div class="bg-sky-400 text-slate-900 p-3 rounded">sky-400</div>
  <div class="bg-orange-500/30 text-orange-300 p-3 rounded">orange 30%</div>
</div>`,
                    tip: "A slash adds transparency: bg-orange-500/30 is 30% opacity.",
                },
                {
                    tag: "text-xl  font-bold",
                    name: "Typography",
                    what: "Control size, weight, alignment, spacing and decoration of text.",
                    use: "Headings, paragraphs, labels.",
                    tw: true,
                    code: `<h1 class="text-3xl font-extrabold text-orange-400">Big heading</h1>
<p class="text-sm text-slate-400 leading-6 tracking-wide">
  Small paragraph with relaxed line height and letter spacing.
</p>
<p class="text-center uppercase font-semibold underline">Centered, uppercase, underlined</p>`,
                },
                {
                    tag: "rounded  border  shadow",
                    name: "Borders, Radius & Shadows",
                    what: "Round the corners, add borders and shadows to make cards and buttons look polished.",
                    use: "Cards, inputs, modals.",
                    tw: true,
                    code: `<div class="p-5 rounded-2xl border border-orange-400 shadow-lg shadow-orange-500/20">
  A card with a border and a soft glow
</div>
<img class="w-16 h-16 rounded-full mt-3" src="https://placehold.co/64" alt="" />`,
                },
                {
                    tag: "w-  h-  max-w-",
                    name: "Width & Height",
                    what: "Set sizes with numbers, fractions (w-1/2), w-full or max-w- to limit the width.",
                    use: "Cards, images and containers.",
                    tw: true,
                    code: `<div class="w-full bg-slate-700 p-2 rounded mb-2">w-full</div>
<div class="w-1/2 bg-slate-600 p-2 rounded mb-2">w-1/2</div>
<div class="w-40 h-16 bg-orange-500 text-black p-2 rounded">w-40 h-16</div>`,
                },
            ],
        },
        {
            id: "layout",
            title: "Layout",
            tags: [
                {
                    tag: "flex",
                    name: "Flexbox",
                    what: "flex puts children in a row. Use justify- for the main axis, items- for the cross axis and gap- for space between.",
                    use: "Navbars, button rows and centering things.",
                    tw: true,
                    code: `<div class="flex items-center justify-between gap-3 p-4 bg-slate-800 rounded-lg">
  <span class="font-bold text-orange-400">DevDash</span>
  <div class="flex gap-3 text-sm">
    <a href="#">Home</a>
    <a href="#">Learn</a>
    <a href="#">About</a>
  </div>
</div>`,
                    tip: "flex-col stacks items in a column. flex-wrap lets them go to the next line.",
                },
                {
                    tag: "grid grid-cols-3",
                    name: "Grid",
                    what: "grid with grid-cols-3 makes three equal columns. Items fill the cells automatically.",
                    use: "Card lists and galleries.",
                    tw: true,
                    code: `<div class="grid grid-cols-3 gap-3">
  <div class="bg-orange-500 text-black p-4 rounded">1</div>
  <div class="bg-orange-500 text-black p-4 rounded">2</div>
  <div class="bg-orange-500 text-black p-4 rounded">3</div>
  <div class="bg-slate-700 p-4 rounded col-span-2">spans 2 columns</div>
  <div class="bg-slate-700 p-4 rounded">6</div>
</div>`,
                },
                {
                    tag: "mx-auto  max-w-",
                    name: "Center a Container",
                    what: "mx-auto centers a block horizontally. Combine it with max-w- to make a centered content area.",
                    use: "Page content wrapper.",
                    tw: true,
                    code: `<div class="max-w-md mx-auto bg-slate-800 p-5 rounded-xl text-center">
  I am centered and never wider than max-w-md
</div>`,
                },
            ],
        },
        {
            id: "states",
            title: "Responsive & States",
            tags: [
                {
                    tag: "hover:  focus:",
                    name: "Hover & Focus",
                    what: "Put hover:, focus: or active: before a class to apply it only in that state. transition makes the change smooth.",
                    use: "Buttons, links and inputs.",
                    tw: true,
                    code: `<button class="bg-orange-500 text-black px-5 py-2 rounded-lg font-semibold
               transition hover:bg-orange-400 hover:-translate-y-1 active:scale-95">
  Hover me
</button>
<input class="ml-3 px-3 py-2 rounded bg-slate-800 border border-slate-600
              focus:outline-none focus:border-orange-400" placeholder="Focus me" />`,
                },
                {
                    tag: "sm: md: lg:",
                    name: "Responsive Design",
                    what: "Tailwind is mobile-first. A class without a prefix is for all screens, md: starts at 768px and lg: at 1024px.",
                    use: "Layouts that change on phones, tablets and desktops.",
                    tw: true,
                    code: `<!-- 1 column on phones, 3 columns from md screens up -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-3">
  <div class="bg-slate-700 p-4 rounded">A</div>
  <div class="bg-slate-700 p-4 rounded">B</div>
  <div class="bg-slate-700 p-4 rounded">C</div>
</div>
<p class="text-sm md:text-xl mt-3">Small text on phones, large text on bigger screens</p>`,
                    tip: "Resize your browser window to see it change. Always design for mobile first.",
                },
                {
                    tag: "dark:",
                    name: "Dark Mode",
                    what: "The dark: prefix applies a class only in dark mode. By default it follows the user's system setting.",
                    use: "Light and dark themes.",
                    lang: "HTML",
                    code: `<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-white p-4 rounded">
  Light by default, dark when dark mode is on
</div>`,
                    tip: "This example is shown as code only, because the live box depends on your system theme.",
                },
            ],
        },
        {
            id: "components",
            title: "Real Components",
            tags: [
                {
                    tag: "button",
                    name: "Buttons",
                    what: "A good button is just a few classes: color, padding, radius and hover.",
                    use: "Every call to action.",
                    tw: true,
                    code: `<div class="flex flex-wrap gap-3">
  <button class="bg-orange-500 hover:bg-orange-400 text-black font-semibold px-5 py-2 rounded-lg">Primary</button>
  <button class="border border-orange-500 text-orange-400 hover:bg-orange-500/10 px-5 py-2 rounded-lg">Outline</button>
  <button class="bg-slate-700 text-slate-400 px-5 py-2 rounded-lg cursor-not-allowed" disabled>Disabled</button>
</div>`,
                },
                {
                    tag: "card",
                    name: "Card",
                    what: "A card combines padding, background, border, radius and shadow with some text.",
                    use: "Courses, products and profiles.",
                    tw: true,
                    code: `<div class="max-w-xs bg-slate-800 border border-slate-700 rounded-2xl p-5 shadow-lg">
  <span class="text-xs font-bold uppercase text-green-400">Beginner</span>
  <h3 class="mt-2 text-xl font-bold">HTML Basics</h3>
  <p class="mt-1 text-sm text-slate-400">Learn tags, forms and tables in 3 days.</p>
  <button class="mt-4 w-full bg-orange-500 hover:bg-orange-400 text-black font-semibold py-2 rounded-lg">
    Start Learning
  </button>
</div>`,
                },
                {
                    tag: "form",
                    name: "Form",
                    what: "Style inputs with padding, border and a focus ring. Add w-full to fill the width.",
                    use: "Login, signup and contact forms.",
                    tw: true,
                    code: `<form class="max-w-sm space-y-3">
  <input class="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600
                focus:outline-none focus:border-orange-400" placeholder="Email" />
  <input type="password" class="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600
                focus:outline-none focus:border-orange-400" placeholder="Password" />
  <button class="w-full bg-orange-500 text-black font-semibold py-2 rounded-lg">Log in</button>
</form>`,
                },
            ],
        },
    ],
    mistakes: [
        "Writing class instead of className in React.",
        "Building class names with string joins (bg-{color}-500). Tailwind cannot find them. Write the full class name.",
        "Forgetting that unprefixed classes apply to all screen sizes (mobile first).",
        "Putting 30 classes on every element instead of making a reusable React component.",
        "Using Tailwind without understanding Flexbox and Grid in CSS.",
        "Forgetting @import \"tailwindcss\"; in your main CSS file.",
    ],
    practice: [
        "Rebuild the DevDash navbar using only Tailwind classes.",
        "Make a course card and show 3 of them in a responsive grid.",
        "Build a login form with focus and hover styles.",
        "Make a layout that is 1 column on phones, 2 on tablets and 4 on desktops.",
    ],
};

/* ===================================================== GIT */
export const git = {
    id: "git",
    title: "Git",
    accent: "Essentials",
    tag: "LEARN GIT",
    lang: "Terminal",
    lead: "Track every change in your project, go back when something breaks, and work on features safely with branches. The Terminal output shows what you should see.",
    intro: {
        title: "The Three Areas of Git",
        text: "Git moves your changes through three places. Once you know this, every command makes sense.",
        bullets: [
            "Working folder: the files you edit.",
            "Staging area: the changes you picked with git add.",
            "Repository: the saved history created by git commit.",
        ],
    },
    starterTitle: "Your First Repository",
    starterText: "Run these commands inside your project folder.",
    starterLang: "Terminal",
    starter: `git init
git add .
git commit -m "First commit"
git log --oneline`,
    categories: [
        {
            id: "setup",
            title: "Setup",
            tags: [
                {
                    tag: "git config",
                    name: "Set Your Name",
                    what: "Tell Git who you are. This is saved in every commit. You only do this once per computer.",
                    use: "The first thing to do after installing Git.",
                    code: `git --version
git config --global user.name "Muhammad Arslan"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main`,
                    out: `git version 2.47.0`,
                    tip: "Use the same email as your GitHub account.",
                },
                {
                    tag: "git init / clone",
                    name: "Start a Repository",
                    what: "git init starts tracking the current folder. git clone downloads an existing project with its full history.",
                    use: "Starting a new project or getting someone else's.",
                    code: `# new project
git init

# existing project from GitHub
git clone https://github.com/USERNAME/project.git`,
                    out: `Initialized empty Git repository in /my-project/.git/`,
                },
            ],
        },
        {
            id: "daily",
            title: "Daily Workflow",
            tags: [
                {
                    tag: "git status",
                    name: "Check the State",
                    what: "Shows which files changed, which are staged and which are not tracked yet. Use it all the time.",
                    use: "Knowing where you are before every commit.",
                    code: `git status`,
                    out: `On branch main
Changes not staged for commit:
        modified:   src/App.jsx

Untracked files:
        src/components/Navbar.jsx`,
                },
                {
                    tag: "git add",
                    name: "Stage Changes",
                    what: "Chooses which changes go into the next commit. Use a file name or a dot for everything.",
                    use: "Preparing a commit.",
                    code: `git add src/App.jsx
git add .`,
                    tip: "git add . adds everything. Check git status first so you do not add secret files.",
                },
                {
                    tag: "git commit",
                    name: "Save a Snapshot",
                    what: "A commit saves the staged changes with a message. Each commit is a point you can return to.",
                    use: "Saving your progress in small steps.",
                    code: `git commit -m "Add navbar with scroll spy"`,
                    out: `[main 3f2a1b9] Add navbar with scroll spy
 2 files changed, 48 insertions(+), 3 deletions(-)`,
                    tip: "Write what the commit does, in present tense: Add login form, Fix button color.",
                },
                {
                    tag: "git log / diff",
                    name: "History & Differences",
                    what: "log shows the commits. diff shows exactly which lines changed.",
                    use: "Finding when something changed.",
                    code: `git log --oneline
git diff
git diff --staged`,
                    out: `3f2a1b9 Add navbar with scroll spy
a81c0de Add hero section
5d9e7f2 First commit`,
                },
            ],
        },
        {
            id: "undo",
            title: "Undo Mistakes",
            tags: [
                {
                    tag: "git restore",
                    name: "Discard Changes",
                    what: "Throws away your edits in a file and returns it to the last commit. It cannot be undone.",
                    use: "When you broke a file and want it back.",
                    code: `git restore src/App.jsx

# remove a file from staging, keep your edits
git restore --staged src/App.jsx`,
                },
                {
                    tag: "commit --amend",
                    name: "Fix the Last Commit",
                    what: "Change the message of the last commit, or add a forgotten file to it.",
                    use: "Typo in the message, or missed one file.",
                    code: `git commit --amend -m "Add navbar with scroll spy"

git add forgotten.js
git commit --amend --no-edit`,
                    tip: "Do not amend commits you already pushed.",
                },
                {
                    tag: "git revert",
                    name: "Undo a Commit Safely",
                    what: "Creates a new commit that cancels an older one. History stays intact, so it is safe for shared projects.",
                    use: "Undoing a bad commit that is already on GitHub.",
                    code: `git log --oneline
git revert 3f2a1b9`,
                },
                {
                    tag: "git stash",
                    name: "Put Work Aside",
                    what: "Stash saves your unfinished changes and gives you a clean folder. Bring them back later.",
                    use: "When you must switch branches in the middle of work.",
                    code: `git stash
git switch other-branch
# ... work ...
git switch main
git stash pop`,
                },
            ],
        },
        {
            id: "branches",
            title: "Branches",
            tags: [
                {
                    tag: "git branch / switch",
                    name: "Create & Switch Branches",
                    what: "A branch is a separate line of work. You can build a feature without touching the main code.",
                    use: "Every new feature or bug fix.",
                    code: `git branch
git switch -c feature-login
git switch main`,
                    out: `* feature-login
  main`,
                    tip: "-c creates the branch and switches to it in one step.",
                },
                {
                    tag: "git merge",
                    name: "Merge a Branch",
                    what: "Brings the commits of one branch into the current one. Switch to main first, then merge the feature.",
                    use: "Finishing a feature.",
                    code: `git switch main
git merge feature-login
git branch -d feature-login`,
                    out: `Updating a81c0de..3f2a1b9
Fast-forward
 src/Login.jsx | 40 ++++++++++++++++++++++++++++++++++++++++`,
                },
                {
                    tag: "<<<<<<<  =======  >>>>>>>",
                    name: "Merge Conflicts",
                    what: "If two branches changed the same line, Git cannot decide. It marks both versions in the file and waits for you.",
                    use: "Resolving conflicts calmly.",
                    lang: "Conflict file",
                    code: `<<<<<<< HEAD
<h1>Welcome to DevDash</h1>
=======
<h1>Learn. Build. Dash.</h1>
>>>>>>> feature-hero

# 1. Edit the file: keep the version you want, delete the markers
# 2. git add the file
# 3. git commit`,
                    tip: "VS Code shows buttons like Accept Current / Accept Incoming above each conflict.",
                },
            ],
        },
        {
            id: "remote",
            title: "Remote (GitHub)",
            tags: [
                {
                    tag: "git remote add",
                    name: "Connect to GitHub",
                    what: "Link your local repo to an empty repository on GitHub. origin is the usual name of that link.",
                    use: "Putting your project online.",
                    code: `git remote add origin https://github.com/USERNAME/my-project.git
git branch -M main
git push -u origin main`,
                },
                {
                    tag: "push / pull / fetch",
                    name: "Share & Update",
                    what: "push uploads your commits. pull downloads and merges new commits. fetch only downloads, without merging.",
                    use: "Working from two computers or in a team.",
                    code: `git push
git pull
git fetch`,
                    tip: "Pull before you start work and before you push, to avoid conflicts.",
                },
            ],
        },
        {
            id: "tips",
            title: "Good Habits",
            tags: [
                {
                    tag: ".gitignore",
                    name: "Ignore Files",
                    what: "List files and folders Git should never track: dependencies, build output and secrets.",
                    use: "Keeping node_modules and .env out of your repo.",
                    lang: ".gitignore",
                    code: `node_modules
dist
.env
.DS_Store`,
                    tip: "Create .gitignore before your first commit. Files already committed stay tracked.",
                },
                {
                    tag: "workflow",
                    name: "A Simple Daily Routine",
                    what: "A routine you can follow for every task. It keeps history clean and your main branch safe.",
                    use: "Working on any project.",
                    lang: "Steps",
                    code: `1. git pull                      (get the latest)
2. git switch -c feature-name    (new branch)
3. ...write code...
4. git add . && git commit -m "Clear message"
5. git push -u origin feature-name
6. Open a Pull Request on GitHub, then merge`,
                },
            ],
        },
    ],
    mistakes: [
        "Committing node_modules or the .env file.",
        "Writing commit messages like 'update' or 'fix'.",
        "Working directly on main for everything.",
        "Making one huge commit after days of work.",
        "Using git reset --hard without understanding it (you lose changes).",
        "Not pulling before pushing, then fighting conflicts.",
    ],
    practice: [
        "Create a repo, make 3 commits and read them with git log --oneline.",
        "Create a branch, change a file, and merge it into main.",
        "Create a merge conflict on purpose and solve it.",
        "Add a .gitignore, and push your DevDash project to GitHub.",
    ],
};

/* ===================================================== GITHUB */
export const github = {
    id: "github",
    title: "GitHub",
    accent: "Essentials",
    tag: "LEARN GITHUB",
    lang: "Terminal",
    lead: "Put your code online, collaborate with others and build a profile that shows your work to the world: repositories, pull requests, README, free hosting.",
    intro: {
        title: "Git vs GitHub",
        text: "Git is the tool on your computer. GitHub is a website that stores Git repositories online and adds teamwork features.",
        bullets: [
            "Your GitHub profile is a portfolio. Recruiters look at it.",
            "Free hosting for websites: GitHub Pages, and easy connection to Vercel or Netlify.",
            "Learn the Git page first, then this one.",
        ],
    },
    starterTitle: "Push Your First Project",
    starterText: "Create an empty repository on github.com first (without README), then run these.",
    starterLang: "Terminal",
    starter: `git init
git add .
git commit -m "First commit"
git branch -M main
git remote add origin https://github.com/USERNAME/devdash.git
git push -u origin main`,
    categories: [
        {
            id: "start",
            title: "Getting Started",
            tags: [
                {
                    tag: "github.com",
                    name: "Create a Repository",
                    what: "A repository (repo) is a project folder stored on GitHub. Make it Public to show it, or Private to keep it to yourself.",
                    use: "Every project you build.",
                    lang: "Steps",
                    code: `1. Sign in to github.com and click New repository
2. Name it (for example: devdash)
3. Choose Public or Private
4. Do not add a README if you already have a local project
5. Click Create repository and copy the URL`,
                },
                {
                    tag: "login",
                    name: "Sign In from the Terminal",
                    what: "When you push for the first time, Git asks you to sign in. The easiest way is the browser login of Git Credential Manager (installed with Git on Windows), or use the GitHub CLI.",
                    use: "Allowing your computer to push to your account.",
                    code: `# easiest: GitHub CLI
gh auth login

# or just run git push and sign in with the browser window that opens`,
                    tip: "GitHub no longer accepts your account password in the terminal. Use the browser login, a token or SSH.",
                },
                {
                    tag: "git push",
                    name: "Upload & Update",
                    what: "After the first push, every new change is just add, commit and push.",
                    use: "Updating your project online.",
                    code: `git add .
git commit -m "Add React guide page"
git push`,
                    out: `Enumerating objects: 9, done.
To https://github.com/USERNAME/devdash.git
   a81c0de..3f2a1b9  main -> main`,
                },
            ],
        },
        {
            id: "collab",
            title: "Collaboration",
            tags: [
                {
                    tag: "Fork",
                    name: "Fork & Clone",
                    what: "A fork is your own copy of someone else's repository on GitHub. Clone it to your computer to work on it.",
                    use: "Contributing to open-source projects.",
                    code: `# 1. Click Fork on the project's page
# 2. Clone YOUR copy:
git clone https://github.com/YOUR-NAME/project.git
cd project
git switch -c fix-typo`,
                },
                {
                    tag: "Pull Request",
                    name: "Pull Requests",
                    what: "A Pull Request (PR) asks the owner to merge your branch. People can review and comment before it is merged.",
                    use: "Every team workflow and every open-source contribution.",
                    code: `git push -u origin fix-typo

# then on GitHub:
# click "Compare & pull request"
# write a clear title and description
# wait for review, then Merge`,
                    tip: "Small PRs get reviewed faster. One PR should do one thing.",
                },
                {
                    tag: "Issues",
                    name: "Issues",
                    what: "Issues are a to-do and bug list for the project. Write what is wrong, and link it in your PR with 'Fixes #12'.",
                    use: "Tracking bugs and ideas.",
                    lang: "Example",
                    code: `Title: Navbar active link is wrong after scrolling
Body:  Steps to reproduce... Expected... Actual...
Labels: bug

In the PR description write:  Fixes #12   (the issue closes automatically)`,
                },
                {
                    tag: "git pull",
                    name: "Stay Up to Date",
                    what: "Others push to the same repository. Pull often so your copy never falls far behind.",
                    use: "Working in a team.",
                    code: `git switch main
git pull
git switch my-branch
git merge main`,
                },
            ],
        },
        {
            id: "showcase",
            title: "Show Your Work",
            tags: [
                {
                    tag: "README.md",
                    name: "A Good README",
                    what: "The README is the front page of your repository. It should explain the project in 30 seconds.",
                    use: "Making recruiters understand your project.",
                    lang: "Markdown",
                    code: `# DevDash

A web development learning platform built with React.

## Features
- HTML, CSS, JavaScript, React guides
- Live code results
- Progress tracking

## Run locally
npm install
npm run dev

## Screenshot
![DevDash](screenshot.png)`,
                    tip: "Add a screenshot and a live link. Projects with a good README get noticed.",
                },
                {
                    tag: "GitHub Pages / Vercel",
                    name: "Free Hosting",
                    what: "Put your website online for free. Vercel and Netlify connect to your repo and rebuild the site on every push.",
                    use: "Sharing your portfolio with a real link.",
                    lang: "Steps",
                    code: `Vercel (easiest for React / Vite):
1. Sign in at vercel.com with GitHub
2. Add New Project and pick your repo
3. Framework: Vite, then click Deploy
4. Every git push updates the live site

GitHub Pages: Settings -> Pages -> choose branch`,
                },
                {
                    tag: "Profile README",
                    name: "Profile Page",
                    what: "Create a repository with the same name as your username. Its README appears on your GitHub profile.",
                    use: "A personal landing page with your skills and links.",
                    lang: "Steps",
                    code: `1. New repository named exactly like your username
2. Tick "Add a README"
3. Write who you are, your skills and your best projects
4. Pin your 6 best repositories on your profile`,
                },
            ],
        },
        {
            id: "safety",
            title: "Safety",
            tags: [
                {
                    tag: ".env / secrets",
                    name: "Never Upload Secrets",
                    what: "Passwords, API keys and database links must never reach GitHub, even in a private repository. Bots scan public repos within seconds.",
                    use: "Protecting your accounts.",
                    code: `# .gitignore
.env
node_modules

# If a secret was pushed:
# 1. Change/revoke the key immediately (the old one is burned)
# 2. Then remove it from the code`,
                    tip: "Deleting the file in a new commit is not enough, because the old commits still contain it.",
                },
            ],
        },
    ],
    mistakes: [
        "Uploading .env files or API keys.",
        "Committing node_modules (add it to .gitignore).",
        "An empty README or a repository with no description.",
        "Pushing everything to main instead of using branches and pull requests.",
        "Typing your GitHub password in the terminal (it no longer works, use the browser login).",
        "Leaving old, broken projects pinned on your profile.",
    ],
    practice: [
        "Push your DevDash project to GitHub with a clear README and screenshot.",
        "Deploy it with Vercel and add the live link to the README.",
        "Fork a small project, fix a typo and open a Pull Request.",
        "Create a profile README and pin your best 3 repositories.",
    ],
};

/* ===================================================== NEXT.JS */
export const nextjs = {
    id: "nextjs",
    title: "Next.js",
    accent: "Essentials",
    tag: "LEARN NEXT.JS",
    lang: "JSX",
    lead: "React with routing, server rendering and a built-in backend. Learn how pages, layouts, data loading and API routes work in the App Router.",
    intro: {
        title: "What Next.js Adds to React",
        text: "React only builds the UI. Next.js is a full framework on top of it, so you do not need to set up routing or a server by yourself.",
        bullets: [
            "Folders become URLs: no router setup.",
            "Pages are rendered on the server, so they load fast and are good for SEO.",
            "You can write backend API routes in the same project.",
            "Learn React first, because Next.js is React plus extra features.",
        ],
    },
    starterTitle: "Create a Next.js App",
    starterText: "Run this, choose the default answers, then open the link in your terminal.",
    starterLang: "Terminal",
    starter: `npx create-next-app@latest my-site
cd my-site
npm run dev

# open http://localhost:3000`,
    categories: [
        {
            id: "routing",
            title: "Pages & Routing",
            tags: [
                {
                    tag: "app/page.js",
                    name: "Pages",
                    what: "Every folder inside app that contains a page.js file becomes a URL.",
                    use: "All your website pages.",
                    code: `app/page.js           ->  /
app/about/page.js     ->  /about
app/blog/page.js      ->  /blog

// app/about/page.js
export default function About() {
  return <h1>About DevDash</h1>;
}`,
                },
                {
                    tag: "layout.js",
                    name: "Layouts",
                    what: "A layout wraps your pages and stays on screen while the page changes. The root layout is where the navbar and footer live.",
                    use: "Navbar, footer and global fonts.",
                    code: `// app/layout.js
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link> | <Link href="/about">About</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}`,
                    tip: "Use the Link component instead of <a>. It navigates without reloading the page.",
                },
                {
                    tag: "[id]",
                    name: "Dynamic Routes",
                    what: "A folder name in square brackets matches any value in the URL. You read it from params.",
                    use: "Blog posts, product pages, user profiles.",
                    code: `// app/blog/[id]/page.js    ->  /blog/1, /blog/hello ...
export default async function Post({ params }) {
  const { id } = await params;
  return <h1>Post number {id}</h1>;
}`,
                    tip: "In recent Next.js versions params is a Promise, so use await params.",
                },
            ],
        },
        {
            id: "components",
            title: "Server & Client",
            tags: [
                {
                    tag: "server component",
                    name: "Server Components",
                    what: "By default every component runs on the server. They can load data directly and send ready HTML to the browser.",
                    use: "Showing data from an API or database.",
                    code: `// app/users/page.js
export default async function Users() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=4");
  const users = await res.json();

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
                    tip: "No useEffect and no loading state needed. The data is already there when the page arrives.",
                },
                {
                    tag: "\"use client\"",
                    name: "Client Components",
                    what: "Anything interactive (useState, useEffect, onClick) needs \"use client\" at the top of the file.",
                    use: "Buttons, forms, menus and anything that reacts to the user.",
                    code: `// app/components/Counter.js
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}`,
                    tip: "Keep client components small. Use them only where you need interaction.",
                },
                {
                    tag: "loading.js / error.js",
                    name: "Loading & Error Pages",
                    what: "Add loading.js to show something while a page loads and error.js to show a friendly message if it fails.",
                    use: "Better user experience with no extra code.",
                    code: `// app/users/loading.js
export default function Loading() {
  return <p>Loading users...</p>;
}

// app/users/error.js
"use client";
export default function Error({ reset }) {
  return <button onClick={reset}>Something went wrong. Try again</button>;
}`,
                },
            ],
        },
        {
            id: "api",
            title: "Backend Inside Next.js",
            tags: [
                {
                    tag: "route.js",
                    name: "API Route Handlers",
                    what: "A route.js file inside the app folder creates an API endpoint. Export a function named after the HTTP method.",
                    use: "Small backends without creating a separate Express server.",
                    code: `// app/api/hello/route.js
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from the API" });
}

export async function POST(request) {
  const body = await request.json();
  return NextResponse.json({ received: body }, { status: 201 });
}`,
                    out: `GET /api/hello  ->  { "message": "Hello from the API" }`,
                },
                {
                    tag: ".env.local",
                    name: "Environment Variables",
                    what: "Put secrets in .env.local. Only variables starting with NEXT_PUBLIC_ are visible in the browser.",
                    use: "Database links and API keys.",
                    lang: ".env",
                    code: `# .env.local
DATABASE_URL=mongodb+srv://...
NEXT_PUBLIC_SITE_NAME=DevDash

// in server code
const url = process.env.DATABASE_URL;`,
                    tip: "Never use NEXT_PUBLIC_ for secrets. Everything with that prefix is public.",
                },
            ],
        },
        {
            id: "optimize",
            title: "Speed & SEO",
            tags: [
                {
                    tag: "next/image",
                    name: "Optimised Images",
                    what: "The Image component resizes images, uses modern formats and loads them lazily.",
                    use: "Fast pages with big pictures.",
                    code: `import Image from "next/image";

export default function Hero() {
  return <Image src="/robot.png" alt="DevDash robot" width={400} height={500} priority />;
}`,
                },
                {
                    tag: "metadata",
                    name: "SEO Metadata",
                    what: "Export a metadata object to set the page title and description that Google shows.",
                    use: "Getting found in search results.",
                    code: `// app/about/page.js
export const metadata = {
  title: "About | DevDash",
  description: "Learn web development step by step with DevDash.",
};`,
                },
                {
                    tag: "npm run build",
                    name: "Build & Deploy",
                    what: "Build creates the optimised version. Vercel (made by the Next.js team) deploys it from GitHub in one click.",
                    use: "Putting your site online.",
                    code: `npm run build
npm start

# or push to GitHub and import the repo on vercel.com`,
                },
            ],
        },
    ],
    mistakes: [
        "Using useState or onClick in a file without \"use client\".",
        "Using <a> instead of Link for internal pages.",
        "Putting secrets in NEXT_PUBLIC_ variables.",
        "Making every component a client component.",
        "Forgetting that the file must be named page.js for a route to exist.",
        "Starting Next.js before understanding React.",
    ],
    practice: [
        "Create Home, About and Contact pages and a navbar in layout.js.",
        "Make a /blog/[id] page that shows the id from the URL.",
        "Fetch users in a server component and show them as cards.",
        "Create an /api/todos route that returns JSON.",
        "Deploy the project on Vercel.",
    ],
};

/* ===================================================== FIREBASE */
export const firebase = {
    id: "firebase",
    title: "Firebase",
    accent: "Essentials",
    tag: "LEARN FIREBASE",
    lang: "JavaScript",
    lead: "A backend without writing a server: user login, a cloud database and hosting, all from your React code.",
    intro: {
        title: "What You Get with Firebase",
        text: "Firebase is Google's backend service. You call its functions from your frontend, and Google runs the servers.",
        bullets: [
            "Authentication: email/password and Google sign-in.",
            "Firestore: a cloud database that can update your page in real time.",
            "Hosting: put your site online with one command.",
            "The free Spark plan is enough for learning and small projects.",
        ],
    },
    starterTitle: "Add Firebase to Your React App",
    starterText: "Create a project at console.firebase.google.com, add a Web app, then install the package.",
    starterLang: "Terminal",
    starter: `npm install firebase

# Firebase console:
# 1. Add project -> Add app (Web)
# 2. Copy the config
# 3. Build -> Authentication -> Get started -> enable Email/Password
# 4. Build -> Firestore Database -> Create database`,
    categories: [
        {
            id: "setup",
            title: "Setup",
            tags: [
                {
                    tag: "initializeApp",
                    name: "Connect Your App",
                    what: "Create one file that connects your app to Firebase and exports the tools you need.",
                    use: "The base of every Firebase project.",
                    code: `// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);`,
                    tip: "Put the values in a .env file (names start with VITE_). The web API key is not a secret, but the security rules are what protect your data.",
                },
            ],
        },
        {
            id: "auth",
            title: "Authentication",
            tags: [
                {
                    tag: "createUserWithEmailAndPassword",
                    name: "Sign Up",
                    what: "Creates a new user from an email and a password. Firebase stores the password safely for you.",
                    use: "Your Sign Up form.",
                    code: `import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

async function signUp(email, password) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    console.log("Created:", cred.user.email);
  } catch (err) {
    console.log(err.code);
  }
}`,
                    out: `Created: ali@mail.com
(wrong case)  auth/email-already-in-use`,
                },
                {
                    tag: "signInWithEmailAndPassword",
                    name: "Log In & Log Out",
                    what: "Signs a user in with email and password. signOut logs them out.",
                    use: "Your Login form and Logout button.",
                    code: `import { signInWithEmailAndPassword, signOut } from "firebase/auth";

await signInWithEmailAndPassword(auth, email, password);

await signOut(auth);`,
                    tip: "Common errors: auth/invalid-credential (wrong email or password) and auth/weak-password (less than 6 characters).",
                },
                {
                    tag: "onAuthStateChanged",
                    name: "Know Who Is Logged In",
                    what: "This listener runs whenever a user logs in or out, and also when the page reloads. Keep the user in React state.",
                    use: "Showing different pages for logged-in users.",
                    code: `import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

function useUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stop = onAuthStateChanged(auth, (u) => setUser(u));
    return stop;
  }, []);

  return user;
}`,
                },
                {
                    tag: "GoogleAuthProvider",
                    name: "Sign in with Google",
                    what: "One click sign-in with a Google account. Enable Google in Authentication, Sign-in method.",
                    use: "A faster signup for your users.",
                    code: `import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

async function googleLogin() {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  console.log(result.user.displayName);
}`,
                },
            ],
        },
        {
            id: "firestore",
            title: "Firestore Database",
            tags: [
                {
                    tag: "addDoc",
                    name: "Save Data",
                    what: "Firestore stores documents (objects) inside collections. addDoc creates one with an automatic id.",
                    use: "Saving reviews, todos and orders.",
                    code: `import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

await addDoc(collection(db, "reviews"), {
  name: "Ali",
  text: "Great platform!",
  createdAt: serverTimestamp(),
});`,
                },
                {
                    tag: "getDocs / query",
                    name: "Read Data",
                    what: "getDocs reads a collection. Use query with orderBy, where and limit to choose what you need.",
                    use: "Showing lists on your page.",
                    code: `import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"), limit(10));
const snap = await getDocs(q);

const reviews = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
console.log(reviews);`,
                    out: `[ { id: 'x7Kq...', name: 'Ali', text: 'Great platform!', ... } ]`,
                },
                {
                    tag: "updateDoc / deleteDoc",
                    name: "Update & Delete",
                    what: "Change fields of one document with updateDoc, or remove it with deleteDoc. You need the document id.",
                    use: "Edit and delete buttons.",
                    code: `import { doc, updateDoc, deleteDoc } from "firebase/firestore";

await updateDoc(doc(db, "reviews", id), { text: "Updated text" });
await deleteDoc(doc(db, "reviews", id));`,
                },
                {
                    tag: "onSnapshot",
                    name: "Real-time Updates",
                    what: "onSnapshot calls your function every time the data changes, for every user, with no refresh.",
                    use: "Chats, live comments and dashboards.",
                    code: `import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";

function useReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const stop = onSnapshot(collection(db, "reviews"), (snap) => {
      setReviews(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return stop;
  }, []);

  return reviews;
}`,
                    tip: "Always return the unsubscribe function from useEffect, so the listener stops when the component leaves.",
                },
            ],
        },
        {
            id: "deploy",
            title: "Rules & Hosting",
            tags: [
                {
                    tag: "Security Rules",
                    name: "Protect Your Data",
                    what: "Rules decide who can read and write. Test mode is open to everyone, which is only safe for a few days of learning.",
                    use: "Making sure users only change their own data.",
                    lang: "Firestore rules",
                    code: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /reviews/{id} {
      allow read: if true;                         // everyone can read
      allow create: if request.auth != null;       // only logged-in users can add
      allow update, delete: if request.auth.uid == resource.data.uid;
    }
  }
}`,
                    tip: "Before sharing your project, replace test mode rules with real rules.",
                },
                {
                    tag: "firebase deploy",
                    name: "Hosting",
                    what: "Firebase Hosting serves your built website from a fast global network, with a free web.app address.",
                    use: "Putting your React app online.",
                    lang: "Terminal",
                    code: `npm install -g firebase-tools
firebase login
firebase init hosting     # public directory: dist, single-page app: Yes
npm run build
firebase deploy`,
                    out: `Hosting URL: https://your-project.web.app`,
                },
            ],
        },
    ],
    mistakes: [
        "Leaving Firestore in test mode (open to everyone) on a live site.",
        "Not handling errors from login (show a clear message to the user).",
        "Forgetting to return the unsubscribe function from onSnapshot and onAuthStateChanged.",
        "Reading all documents when you only need ten (use limit).",
        "Putting the config in many files instead of one firebase.js.",
        "Showing a protected page before onAuthStateChanged has answered (use a loading state).",
    ],
    practice: [
        "Connect your DevDash Sign Up and Login forms to Firebase Authentication.",
        "Save student reviews in Firestore and show them with onSnapshot.",
        "Show a Logout button and the user email only when someone is logged in.",
        "Write security rules so only logged-in users can add a review.",
        "Deploy the site with Firebase Hosting.",
    ],
};

/* ===================================================== POSTMAN */
export const postman = {
    id: "postman",
    title: "Postman",
    accent: "Essentials",
    tag: "LEARN POSTMAN",
    lang: "Postman",
    lead: "Test your APIs without a frontend: send requests, read responses, save collections and write simple automatic tests.",
    intro: {
        title: "Why Test with Postman?",
        text: "A browser can only send GET requests easily. Postman lets you send any request with any body, header or token, so you can check your backend before building the frontend.",
        bullets: [
            "Download it from postman.com, or use Thunder Client inside VS Code.",
            "Every request has a method, a URL, headers and an optional body.",
            "Always check two things: the status code and the response body.",
        ],
    },
    starterTitle: "Send Your First Request",
    starterText: "Start your Express server, open Postman and try this.",
    starterLang: "Postman",
    starter: `Method:  GET
URL:     http://localhost:3000/todos

Click Send

Status: 200 OK
Body:   [ { "id": 1, "text": "Learn Express" } ]`,
    categories: [
        {
            id: "basics",
            title: "Basics",
            tags: [
                {
                    tag: "GET",
                    name: "Read Data",
                    what: "Choose GET, type the URL and press Send. Use the Params tab to add a query string safely.",
                    use: "Checking that a list or detail route works.",
                    code: `GET  http://localhost:3000/todos
GET  http://localhost:3000/todos/1
GET  http://localhost:3000/search?q=js     (Params tab: q = js)`,
                    out: `Status: 200 OK     Time: 12 ms
[ { "id": 1, "text": "Learn Express", "done": false } ]`,
                },
                {
                    tag: "POST + Body",
                    name: "Send JSON Data",
                    what: "For POST and PUT: open the Body tab, choose raw, then JSON, and type the data.",
                    use: "Testing signup, login and create routes.",
                    code: `POST  http://localhost:3000/todos

Body -> raw -> JSON:
{
  "text": "Learn Postman"
}`,
                    out: `Status: 201 Created
{ "id": 1730000000000, "text": "Learn Postman", "done": false }`,
                    tip: "If req.body is undefined on the server, check that Body is set to JSON and that express.json() is used.",
                },
                {
                    tag: "PUT / DELETE",
                    name: "Update & Delete",
                    what: "Use the id in the URL. PUT sends the new data in the body, DELETE needs no body.",
                    use: "Testing the rest of CRUD.",
                    code: `PUT     http://localhost:3000/todos/1     Body: { "done": true }
DELETE  http://localhost:3000/todos/1`,
                    out: `PUT     -> 200 OK  { "id": 1, "done": true }
DELETE  -> 200 OK  { "ok": true }`,
                },
                {
                    tag: "Status",
                    name: "Read the Response",
                    what: "The status code tells you what happened. The Body tab shows the data. Headers and Time are also useful.",
                    use: "Finding out why a request failed.",
                    lang: "Cheat sheet",
                    code: `200 OK            worked
201 Created       new item saved
400 Bad Request   missing or wrong data
401 Unauthorized  not logged in
403 Forbidden     not allowed
404 Not Found     wrong URL or id
500 Server Error  a bug in your server (read the terminal)`,
                },
            ],
        },
        {
            id: "auth",
            title: "Headers & Login",
            tags: [
                {
                    tag: "Authorization",
                    name: "Send a Token",
                    what: "After login, your API returns a token. Add it in the Authorization tab as a Bearer token, to call protected routes.",
                    use: "Testing routes protected with JWT.",
                    code: `1. POST /login  ->  copy the token from the response
2. Open the request for a private route (GET /profile)
3. Authorization tab -> Type: Bearer Token -> paste the token
4. Send

Header that is sent:
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...`,
                    out: `Without token:  401 { "error": "Please log in" }
With token:     200 { "id": "66f1...", "email": "ali@mail.com" }`,
                },
                {
                    tag: "Headers",
                    name: "Headers Tab",
                    what: "Headers carry extra information. Postman adds common ones automatically, and you can add your own.",
                    use: "Content-Type, tokens and API keys.",
                    code: `Content-Type:   application/json
Authorization:  Bearer <token>
x-api-key:      your-key`,
                },
            ],
        },
        {
            id: "organise",
            title: "Organise",
            tags: [
                {
                    tag: "Collection",
                    name: "Collections",
                    what: "A collection is a folder of saved requests. Put one request for each route of your API in it.",
                    use: "Re-testing your whole API after every change.",
                    lang: "Steps",
                    code: `1. New -> Collection -> name it "DevDash API"
2. Create requests: Get todos, Create todo, Delete todo...
3. Save each request into the collection
4. Share it or export it as a JSON file`,
                },
                {
                    tag: "{{baseUrl}}",
                    name: "Environment Variables",
                    what: "Store values like the server address or token in an environment and use them as {{name}}. Switch from local to live in one click.",
                    use: "Not retyping http://localhost:3000 in every request.",
                    code: `Environment "Local":
  baseUrl = http://localhost:3000
  token   = (paste after login)

Environment "Live":
  baseUrl = https://devdash-api.onrender.com

Request URL:  {{baseUrl}}/todos
Header:       Authorization: Bearer {{token}}`,
                },
            ],
        },
        {
            id: "tests",
            title: "Automatic Tests",
            tags: [
                {
                    tag: "pm.test",
                    name: "Write a Test",
                    what: "In the Tests tab, write JavaScript that checks the response. Postman runs it after every Send and shows pass or fail.",
                    use: "Catching broken routes quickly.",
                    lang: "JavaScript",
                    code: `pm.test("Status is 200", () => {
  pm.response.to.have.status(200);
});

pm.test("Returns an array", () => {
  const data = pm.response.json();
  pm.expect(data).to.be.an("array");
});

// save a token for the next requests
const body = pm.response.json();
if (body.token) pm.environment.set("token", body.token);`,
                    out: `PASS  Status is 200
PASS  Returns an array`,
                    tip: "Saving the token with pm.environment.set means you do not have to copy and paste it after every login.",
                },
                {
                    tag: "alternatives",
                    name: "Lighter Tools",
                    what: "You do not always need the full app. These tools do the same job.",
                    use: "Quick tests inside your editor or terminal.",
                    lang: "Options",
                    code: `Thunder Client    VS Code extension, very light
REST Client       write requests in a .http file in VS Code
curl              works in any terminal

curl http://localhost:3000/todos`,
                },
            ],
        },
    ],
    mistakes: [
        "Forgetting to set the Body to raw + JSON, so the server receives nothing.",
        "Testing against the wrong port or an old server that is still running.",
        "Ignoring the status code and only looking at the body.",
        "Pasting a token that has expired.",
        "Retyping the full URL everywhere instead of using an environment variable.",
        "Not reading the server terminal when you get a 500 error.",
    ],
    practice: [
        "Test every route of your todo API: GET, POST, PUT and DELETE.",
        "Register and log in, then call a protected route with the Bearer token.",
        "Put all requests in a collection with a {{baseUrl}} variable.",
        "Write one test that checks the status code and one that checks the response body.",
    ],
};