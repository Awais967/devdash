export const starter = `// Open the Mongo shell and try your first commands
mongosh

use devdash
db.students.insertOne({ name: "Ali", age: 20, skills: ["HTML", "CSS"] })
db.students.find()`;

export const categories = [
    {
        id: "start",
        title: "Getting Started",
        tags: [
            {
                tag: "document",
                name: "What is MongoDB?",
                what: "MongoDB is a NoSQL database. Instead of tables and rows it stores flexible documents that look like JSON, grouped in collections.",
                use: "Storing users, products, posts and orders for web apps.",
                lang: "Concept",
                code: `SQL (MySQL)         MongoDB
-----------         -------
Database      ->    Database
Table         ->    Collection
Row           ->    Document
Column        ->    Field

// One document in the "students" collection:
{
  _id: ObjectId("66f1a2b3c4d5e6f7a8b9c0d1"),
  name: "Ali",
  age: 20,
  skills: ["HTML", "CSS"]
}`,
                tip: "Every document gets a unique _id automatically.",
            },
            {
                tag: "mongosh",
                name: "Install & Open the Shell",
                what: "Install MongoDB Community Server (or use free MongoDB Atlas in the cloud) and open mongosh, the interactive shell.",
                use: "Practising queries before using them in code.",
                lang: "Terminal",
                code: `mongosh --version
mongosh

test> use devdash
switched to db devdash`,
                tip: "Easiest way to start: create a free cluster on mongodb.com/atlas and use MongoDB Compass (the visual app) to browse your data.",
            },
            {
                tag: "show dbs / use",
                name: "Databases & Collections",
                what: "Switch databases with use. A database or collection is created automatically the first time you insert data.",
                use: "Moving around your data.",
                lang: "mongosh",
                code: `show dbs
use devdash
show collections
db.students.countDocuments()
db.dropDatabase()`,
                out: `admin    40.00 KiB
local    72.00 KiB
devdash  8.00 KiB

students
2`,
                tip: "dropDatabase() deletes everything in the current database. Use it carefully.",
            },
        ],
    },

    {
        id: "crud",
        title: "CRUD Basics",
        tags: [
            {
                tag: "insertOne / insertMany",
                name: "Create",
                what: "Add one or many documents to a collection.",
                use: "Signup, new post, new order.",
                lang: "mongosh",
                code: `db.students.insertOne({ name: "Ali", age: 20, city: "Lahore" })

db.students.insertMany([
  { name: "Sara", age: 22, city: "Karachi" },
  { name: "Ahmed", age: 19, city: "Lahore" }
])`,
                out: `{ acknowledged: true, insertedId: ObjectId("66f1...") }
{ acknowledged: true, insertedIds: { '0': ObjectId("66f2..."), '1': ObjectId("66f3...") } }`,
            },
            {
                tag: "find / findOne",
                name: "Read",
                what: "find() returns all matching documents. Pass a filter to narrow results. findOne() returns just the first match.",
                use: "Showing lists and detail pages.",
                lang: "mongosh",
                code: `db.students.find()
db.students.find({ city: "Lahore" })
db.students.findOne({ name: "Sara" })`,
                out: `[
  { _id: ObjectId("66f1..."), name: 'Ali', age: 20, city: 'Lahore' },
  { _id: ObjectId("66f3..."), name: 'Ahmed', age: 19, city: 'Lahore' }
]`,
            },
            {
                tag: "updateOne / $set",
                name: "Update",
                what: "Change fields of matching documents. Always use an operator like $set, otherwise you may replace the whole document.",
                use: "Edit profile, mark todo as done.",
                lang: "mongosh",
                code: `db.students.updateOne(
  { name: "Ali" },
  { $set: { city: "Islamabad" } }
)

db.students.updateMany(
  { city: "Lahore" },
  { $inc: { age: 1 } }
)`,
                out: `{ matchedCount: 1, modifiedCount: 1 }
{ matchedCount: 1, modifiedCount: 1 }`,
                tip: "$set changes a field, $inc adds to a number, $unset removes a field.",
            },
            {
                tag: "deleteOne / deleteMany",
                name: "Delete",
                what: "Remove one or many documents that match a filter.",
                use: "Delete account, remove a comment.",
                lang: "mongosh",
                code: `db.students.deleteOne({ name: "Ahmed" })
db.students.deleteMany({ age: { $lt: 18 } })`,
                out: `{ acknowledged: true, deletedCount: 1 }`,
                tip: "deleteMany({}) with an empty filter deletes everything in the collection.",
            },
        ],
    },

    {
        id: "query",
        title: "Querying Data",
        tags: [
            {
                tag: "$gt $lt $gte $in",
                name: "Comparison Operators",
                what: "Compare values: greater than, less than, equal or inside a list.",
                use: "Price filters, age checks and category filters.",
                lang: "mongosh",
                code: `db.students.find({ age: { $gt: 20 } })
db.students.find({ age: { $gte: 18, $lte: 22 } })
db.students.find({ city: { $in: ["Lahore", "Karachi"] } })
db.students.find({ city: { $ne: "Lahore" } })`,
                tip: "$gt greater, $gte greater or equal, $lt less, $lte less or equal, $ne not equal.",
            },
            {
                tag: "$and $or",
                name: "Logical Operators",
                what: "Combine conditions. Several fields in one filter already mean AND. Use $or when either condition is enough.",
                use: "Search with more than one rule.",
                lang: "mongosh",
                code: `// AND (both must be true)
db.students.find({ city: "Lahore", age: { $gt: 19 } })

// OR (either one)
db.students.find({
  $or: [{ city: "Karachi" }, { age: { $lt: 20 } }]
})`,
            },
            {
                tag: "sort / limit / skip",
                name: "Sort, Limit & Pagination",
                what: "Order results with sort (1 = ascending, -1 = descending), and use limit and skip to build pages.",
                use: "Newest first, top 10 lists and page 2, page 3...",
                lang: "mongosh",
                code: `db.students.find().sort({ age: -1 })
db.students.find().limit(5)

// page 2, with 5 items per page
db.students.find().skip(5).limit(5)`,
            },
            {
                tag: "projection",
                name: "Choose Fields",
                what: "The second argument of find() decides which fields to return. 1 includes a field and 0 hides it.",
                use: "Sending only what the frontend needs (never send passwords).",
                lang: "mongosh",
                code: `db.students.find({}, { name: 1, city: 1, _id: 0 })`,
                out: `[
  { name: 'Ali', city: 'Islamabad' },
  { name: 'Sara', city: 'Karachi' }
]`,
            },
            {
                tag: "dot notation / $push",
                name: "Arrays & Nested Fields",
                what: "Reach inside objects with dot notation. Query arrays directly, and change them with $push and $addToSet.",
                use: "Skills, tags, addresses and comments.",
                lang: "mongosh",
                code: `// find students who know CSS
db.students.find({ skills: "CSS" })

// add a skill (no duplicates)
db.students.updateOne({ name: "Ali" }, { $addToSet: { skills: "React" } })

// nested field
db.users.find({ "address.city": "Lahore" })`,
                tip: "$push adds even if the value exists. $addToSet adds only if it is new.",
            },
            {
                tag: "$regex",
                name: "Text Search",
                what: "Search inside text with a regular expression. The i option ignores upper and lower case.",
                use: "Simple search boxes.",
                lang: "mongosh",
                code: `db.students.find({ name: { $regex: "^al", $options: "i" } })`,
                tip: "For big collections use a text index instead (see Indexes).",
            },
        ],
    },

    {
        id: "advanced",
        title: "Aggregation & Indexes",
        tags: [
            {
                tag: "aggregate",
                name: "Aggregation Pipeline",
                what: "Process data in stages: $match filters, $group summarises, $sort orders. Each stage passes its result to the next.",
                use: "Reports, totals, averages and dashboards.",
                lang: "mongosh",
                code: `db.students.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $group: { _id: "$city", total: { $sum: 1 }, avgAge: { $avg: "$age" } } },
  { $sort: { total: -1 } }
])`,
                out: `[
  { _id: 'Lahore', total: 3, avgAge: 20.3 },
  { _id: 'Karachi', total: 1, avgAge: 22 }
]`,
                tip: "Put $match first so MongoDB works on fewer documents.",
            },
            {
                tag: "$lookup",
                name: "Join Collections",
                what: "$lookup connects two collections, like a JOIN in SQL.",
                use: "Showing an order together with its customer.",
                lang: "mongosh",
                code: `db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  }
])`,
            },
            {
                tag: "createIndex",
                name: "Indexes",
                what: "An index is like a book's index page. It makes searches on that field much faster. A unique index also blocks duplicates.",
                use: "Fast searches and unique emails.",
                lang: "mongosh",
                code: `db.users.createIndex({ email: 1 }, { unique: true })
db.students.createIndex({ city: 1 })
db.students.getIndexes()`,
                out: `email_1
city_1`,
                tip: "Index the fields you search or sort by often. Too many indexes slow down writes.",
            },
        ],
    },

    {
        id: "schema",
        title: "Schema Design",
        tags: [
            {
                tag: "embed",
                name: "Embedding",
                what: "Put related data inside the same document. It is fast because one query returns everything.",
                use: "Data that is read together and stays small: address, profile settings.",
                lang: "mongosh",
                code: `{
  name: "Ali",
  address: { city: "Lahore", country: "Pakistan" },
  skills: ["HTML", "CSS"]
}`,
            },
            {
                tag: "reference",
                name: "Referencing",
                what: "Store the _id of another document. Use it when data is large, grows without limit or is shared by many documents.",
                use: "Posts and their users, orders and their products.",
                lang: "mongosh",
                code: `// users collection
{ _id: ObjectId("u1"), name: "Ali" }

// posts collection
{ title: "My first post", author: ObjectId("u1") }`,
                tip: "Rule of thumb: embed when data is read together and small, reference when it grows or is shared.",
            },
        ],
    },

    {
        id: "mongoose",
        title: "Mongoose (Node.js)",
        tags: [
            {
                tag: "mongoose.connect",
                name: "Connect",
                what: "Mongoose is the most popular library to use MongoDB from Node.js. First connect with your connection string.",
                use: "Starting every Node + MongoDB project.",
                lang: "JavaScript",
                code: `// npm install mongoose dotenv
require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Connection failed: " + err.message));`,
                out: `MongoDB connected`,
                tip: "Keep MONGO_URL in your .env file, never in the code.",
            },
            {
                tag: "Schema / model",
                name: "Schema & Model",
                what: "A schema describes the shape of your documents and adds rules. A model gives you functions to work with the collection.",
                use: "Defining users, products and posts.",
                lang: "JavaScript",
                code: `const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    age: { type: Number, min: 5, max: 100 },
    skills: [String],
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;`,
                tip: "timestamps: true adds createdAt and updatedAt automatically. Mongoose turns Student into the students collection.",
            },
            {
                tag: "create / find / update / delete",
                name: "CRUD with Mongoose",
                what: "The same CRUD operations, but as async functions on your model.",
                use: "The database code behind your Express routes.",
                lang: "JavaScript",
                code: `async function demo() {
  const s = await Student.create({ name: "Ali", email: "ali@mail.com", age: 20 });

  const all = await Student.find({ age: { $gte: 18 } }).sort({ age: -1 });
  const one = await Student.findById(s._id);

  await Student.findByIdAndUpdate(s._id, { age: 21 }, { new: true });
  await Student.findByIdAndDelete(s._id);

  console.log(all.length, one.name);
}`,
                out: `1 Ali`,
                tip: "Use { new: true } to get the updated document back instead of the old one.",
            },
            {
                tag: "required / validate",
                name: "Validation",
                what: "Schema rules reject bad data before it is saved. Catch the error and send a clear message.",
                use: "Making sure every user has a valid email, name and age.",
                lang: "JavaScript",
                code: `try {
  await Student.create({ email: "no-name@mail.com" });
} catch (err) {
  console.log(err.message);
}`,
                out: `Student validation failed: name: Path 'name' is required.`,
            },
            {
                tag: "ref / populate",
                name: "Populate (Relations)",
                what: "Store a reference to another model, then use populate() to replace the id with the full document.",
                use: "Showing a post together with its author.",
                lang: "JavaScript",
                code: `const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
const Post = mongoose.model("Post", postSchema);

const posts = await Post.find().populate("author", "name email");
console.log(posts[0].author.name);`,
                out: `Ali`,
            },
        ],
    },

    {
        id: "atlas",
        title: "Atlas & Safety",
        tags: [
            {
                tag: "MongoDB Atlas",
                name: "Free Cloud Database",
                what: "Atlas hosts MongoDB for you in the cloud. A free cluster is enough for learning and small projects.",
                use: "A database that works on your computer and on your live server.",
                lang: "Steps",
                code: `1. Create an account at mongodb.com/atlas
2. Create a free cluster (M0)
3. Database Access   -> add a user with a password
4. Network Access    -> add your IP (0.0.0.0/0 for testing only)
5. Connect -> Drivers -> copy the connection string

mongodb+srv://USER:PASSWORD@cluster0.abcde.mongodb.net/devdash`,
                tip: "Replace USER and PASSWORD with your own, and put the full string in .env as MONGO_URL.",
            },
            {
                tag: ".env",
                name: "Keep the String Secret",
                what: "Your connection string contains your password. Keep it in .env and add .env to .gitignore.",
                use: "Not leaking your database to the world.",
                lang: ".env",
                code: `# .env
PORT=3000
MONGO_URL=mongodb+srv://USER:PASSWORD@cluster0.abcde.mongodb.net/devdash

# .gitignore
node_modules
.env`,
                tip: "If a password ever reaches GitHub, change it in Atlas immediately.",
            },
        ],
    },
];

export const mistakes = [
    "Updating without $set, which can replace the whole document.",
    "Running deleteMany({}) or dropDatabase() by mistake.",
    "Forgetting that find() returns many documents and findOne() returns one.",
    "Comparing an id string with an ObjectId (use findById or new ObjectId(id)).",
    "Forgetting await, so you get a Promise instead of data.",
    "Uploading the connection string or .env file to GitHub.",
    "Leaving Atlas open to 0.0.0.0/0 on a live project.",
    "Saving plain passwords instead of hashing them with bcrypt.",
];

export const practice = [
    "Create a students collection and insert 5 documents in mongosh.",
    "Find all students from Lahore who are older than 18, sorted by name.",
    "Use aggregate to count how many students live in each city.",
    "Create a Mongoose model for todos and connect it to an Express API.",
    "Connect your React app to that API so todos stay after a refresh.",
];