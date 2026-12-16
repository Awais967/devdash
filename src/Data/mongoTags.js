export const starter = `// Start the MongoDB shell in your terminal:
// mongosh

use devdash
db.users.insertOne({ name: "Ali", age: 20 })
db.users.find()`;

export const categories = [
  {
    id: "basics",
    title: "Basics",
    tags: [
      {
        tag: "mongosh",
        name: "Connect to MongoDB",
        what: "mongosh is the MongoDB shell. You type it in the terminal to talk to your database directly.",
        use: "Testing queries and looking at your data by hand.",
        lang: "Terminal",
        code: `mongosh`,
        noPreview: true,
        out: `Current Mongosh Log ID: 65f1a2b3c4d5e6f7a8b9c0d1
Connecting to: mongodb://127.0.0.1:27017
test>`,
        tip: "MongoDB must be installed and running first. You can also use a free cloud database from MongoDB Atlas.",
      },
      {
        tag: "show dbs / use",
        name: "Databases",
        what: "show dbs lists your databases. use switches to one. A database is created the first time you save data in it.",
        use: "Keeping the data of each project in its own database.",
        lang: "mongosh",
        code: `show dbs
use devdash
db`,
        noPreview: true,
        out: `admin    40.00 KiB
config   72.00 KiB
local    72.00 KiB
switched to db devdash
devdash`,
        tip: "A new database does not show up in show dbs until it has some data.",
      },
      {
        tag: "collection",
        name: "Collections and Documents",
        what: "A collection is a group of documents, like a table. A document is one record, written like a JavaScript object.",
        use: "Storing users, products and posts, each in its own collection.",
        lang: "mongosh",
        code: `// users is a collection
// each user is a document
{
  name: "Ali",
  age: 20,
  skills: ["HTML", "CSS"]
}`,
        noPreview: true,
        out: `Database      ->  devdash
Collection    ->  users
Document      ->  { name: "Ali", age: 20, skills: [...] }`,
        tip: "Documents in the same collection can have different fields. MongoDB does not force a fixed shape.",
      },
      {
        tag: "insertOne",
        name: "Insert One Document",
        what: "Adds one new document to a collection. MongoDB gives it a unique _id automatically.",
        use: "Saving a new user, a new post or a new order.",
        lang: "mongosh",
        code: `db.users.insertOne({
  name: "Ali",
  age: 20,
  city: "Lahore"
})`,
        noPreview: true,
        out: `{
  acknowledged: true,
  insertedId: ObjectId('65f1a2b3c4d5e6f7a8b9c0d1')
}`,
        tip: "The collection is created automatically the first time you insert into it.",
      },
      {
        tag: "insertMany",
        name: "Insert Many Documents",
        what: "Adds several documents in one command. You pass an array.",
        use: "Loading sample data or importing a list.",
        lang: "mongosh",
        code: `db.users.insertMany([
  { name: "Sara", age: 22, city: "Karachi" },
  { name: "Usman", age: 19, city: "Lahore" },
  { name: "Hina", age: 25, city: "Islamabad" }
])`,
        noPreview: true,
        out: `{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('65f1a2b3c4d5e6f7a8b9c0d2'),
    '1': ObjectId('65f1a2b3c4d5e6f7a8b9c0d3'),
    '2': ObjectId('65f1a2b3c4d5e6f7a8b9c0d4')
  }
}`,
      },
    ],
  },

  {
    id: "read",
    title: "Reading Data",
    tags: [
      {
        tag: "find()",
        name: "Find All",
        what: "Returns every document of a collection. Add .pretty() in old versions to make it easier to read.",
        use: "Looking at everything stored in a collection.",
        lang: "mongosh",
        code: `db.users.find()`,
        noPreview: true,
        out: `[
  { _id: ObjectId('65f1...d1'), name: 'Ali', age: 20, city: 'Lahore' },
  { _id: ObjectId('65f1...d2'), name: 'Sara', age: 22, city: 'Karachi' },
  { _id: ObjectId('65f1...d3'), name: 'Usman', age: 19, city: 'Lahore' },
  { _id: ObjectId('65f1...d4'), name: 'Hina', age: 25, city: 'Islamabad' }
]`,
      },
      {
        tag: "find({ })",
        name: "Filter",
        what: "Pass an object to find only the documents that match it.",
        use: "Finding the users from one city, or one product by name.",
        lang: "mongosh",
        code: `db.users.find({ city: "Lahore" })`,
        noPreview: true,
        out: `[
  { _id: ObjectId('65f1...d1'), name: 'Ali', age: 20, city: 'Lahore' },
  { _id: ObjectId('65f1...d3'), name: 'Usman', age: 19, city: 'Lahore' }
]`,
        tip: "Field names and values are case sensitive: Lahore is not the same as lahore.",
      },
      {
        tag: "findOne",
        name: "Find One",
        what: "Returns only the first document that matches, or null if there is none.",
        use: "Finding a user by email at login.",
        lang: "mongosh",
        code: `db.users.findOne({ name: "Sara" })`,
        noPreview: true,
        out: `{
  _id: ObjectId('65f1...d2'),
  name: 'Sara',
  age: 22,
  city: 'Karachi'
}`,
      },
      {
        tag: "projection",
        name: "Choose Fields",
        what: "The second argument chooses which fields to return. 1 includes a field and 0 hides it.",
        use: "Sending only the data you need, and hiding things like passwords.",
        lang: "mongosh",
        code: `db.users.find({}, { name: 1, city: 1, _id: 0 })`,
        noPreview: true,
        out: `[
  { name: 'Ali', city: 'Lahore' },
  { name: 'Sara', city: 'Karachi' },
  { name: 'Usman', city: 'Lahore' },
  { name: 'Hina', city: 'Islamabad' }
]`,
        tip: "_id is shown by default. Use _id: 0 to hide it.",
      },
      {
        tag: "sort / limit",
        name: "Sort and Limit",
        what: "sort orders the results (1 is small to big, -1 is big to small). limit keeps only the first few.",
        use: "Top 5 products, newest posts and pagination.",
        lang: "mongosh",
        code: `db.users.find().sort({ age: -1 }).limit(2)`,
        noPreview: true,
        out: `[
  { name: 'Hina', age: 25, city: 'Islamabad' },
  { name: 'Sara', age: 22, city: 'Karachi' }
]`,
      },
      {
        tag: "countDocuments",
        name: "Count",
        what: "Counts how many documents match a filter.",
        use: "Showing the number of users, orders or comments.",
        lang: "mongosh",
        code: `db.users.countDocuments()
db.users.countDocuments({ city: "Lahore" })`,
        noPreview: true,
        out: `4
2`,
      },
    ],
  },

  {
    id: "change",
    title: "Update & Delete",
    tags: [
      {
        tag: "$set",
        name: "Update One",
        what: "updateOne finds the first match and changes it. $set changes only the fields you name.",
        use: "Editing a profile, changing a price or a status.",
        lang: "mongosh",
        code: `db.users.updateOne(
  { name: "Ali" },
  { $set: { age: 21, city: "Multan" } }
)`,
        noPreview: true,
        out: `{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1
}`,
        tip: "Without $set, MongoDB would replace the whole document.",
      },
      {
        tag: "$inc",
        name: "Increase a Number",
        what: "$inc adds to a number field, or subtracts if you use a negative number.",
        use: "Counters, likes, stock and scores.",
        lang: "mongosh",
        code: `db.users.updateOne(
  { name: "Sara" },
  { $inc: { age: 1 } }
)`,
        noPreview: true,
        out: `{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1
}`,
      },
      {
        tag: "updateMany",
        name: "Update Many",
        what: "Changes every document that matches the filter, not only the first one.",
        use: "Changing the city name for many users, or marking many orders as shipped.",
        lang: "mongosh",
        code: `db.users.updateMany(
  { city: "Lahore" },
  { $set: { country: "Pakistan" } }
)`,
        noPreview: true,
        out: `{
  acknowledged: true,
  matchedCount: 2,
  modifiedCount: 2
}`,
      },
      {
        tag: "deleteOne",
        name: "Delete One",
        what: "Removes the first document that matches the filter.",
        use: "Deleting an account, a post or a comment.",
        lang: "mongosh",
        code: `db.users.deleteOne({ name: "Hina" })`,
        noPreview: true,
        out: `{ acknowledged: true, deletedCount: 1 }`,
        tip: "Deleted documents cannot be brought back, so always check the filter first.",
      },
      {
        tag: "deleteMany",
        name: "Delete Many",
        what: "Removes every document that matches. An empty filter removes everything in the collection.",
        use: "Cleaning old data or clearing a test collection.",
        lang: "mongosh",
        code: `db.users.deleteMany({ age: { $lt: 20 } })`,
        noPreview: true,
        out: `{ acknowledged: true, deletedCount: 1 }`,
        tip: "deleteMany({}) deletes all documents. Be very careful with an empty filter.",
      },
    ],
  },

  {
    id: "operators",
    title: "Query Operators",
    tags: [
      {
        tag: "$gt / $lt",
        name: "Comparison",
        what: "$gt means greater than, $gte greater or equal, $lt less than and $lte less or equal.",
        use: "Prices in a range, ages over 18 and dates after a day.",
        lang: "mongosh",
        code: `db.users.find({ age: { $gte: 20, $lt: 25 } })`,
        noPreview: true,
        out: `[
  { name: 'Ali', age: 20, city: 'Lahore' },
  { name: 'Sara', age: 22, city: 'Karachi' }
]`,
      },
      {
        tag: "$in",
        name: "Match a List",
        what: "$in matches a document when a field equals any value in a list.",
        use: "Users from several cities, or products in several categories.",
        lang: "mongosh",
        code: `db.users.find({ city: { $in: ["Lahore", "Karachi"] } })`,
        noPreview: true,
        out: `[
  { name: 'Ali', city: 'Lahore' },
  { name: 'Sara', city: 'Karachi' },
  { name: 'Usman', city: 'Lahore' }
]`,
      },
      {
        tag: "$or / $and",
        name: "Logical Operators",
        what: "$or matches when any condition is true. $and matches when all of them are true.",
        use: "Combining several rules in one search.",
        lang: "mongosh",
        code: `db.users.find({
  $or: [
    { city: "Karachi" },
    { age: { $gt: 24 } }
  ]
})`,
        noPreview: true,
        out: `[
  { name: 'Sara', age: 22, city: 'Karachi' },
  { name: 'Hina', age: 25, city: 'Islamabad' }
]`,
        tip: "A normal filter with several fields already works like $and.",
      },
      {
        tag: "$push",
        name: "Add to an Array",
        what: "$push adds a value to an array inside a document. $addToSet adds it only if it is not there yet.",
        use: "Adding a tag to a post, or a skill to a profile.",
        lang: "mongosh",
        code: `db.users.updateOne(
  { name: "Ali" },
  { $push: { skills: "JavaScript" } }
)`,
        noPreview: true,
        out: `{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1
}`,
      },
      {
        tag: "$regex",
        name: "Text Search",
        what: "Finds text that matches a pattern. The i option ignores upper and lower case.",
        use: "Search boxes that find names starting with or containing some letters.",
        lang: "mongosh",
        code: `db.users.find({ name: { $regex: "^s", $options: "i" } })`,
        noPreview: true,
        out: `[
  { name: 'Sara', age: 22, city: 'Karachi' }
]`,
        tip: "^s means the name starts with s.",
      },
    ],
  },

  {
    id: "mongoose",
    title: "Mongoose (Node.js)",
    tags: [
      {
        tag: "mongoose.connect",
        name: "Connect from Node.js",
        what: "Mongoose is a package that connects your Node.js app to MongoDB and gives your data a clear shape.",
        use: "Every Express and MongoDB project.",
        lang: "Node.js",
        code: `// npm install mongoose
const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/devdash")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Error: " + err.message));`,
        noPreview: true,
        out: `MongoDB connected`,
        tip: "Keep the connection string in a .env file, never inside your code.",
      },
      {
        tag: "new Schema()",
        name: "Schema and Model",
        what: "A schema describes the fields and types of a document. A model lets you create and search that data.",
        use: "Giving the data of your app a clear and safe structure.",
        lang: "Node.js",
        code: `const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, min: 0 },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);`,
        noPreview: true,
        out: `Model "User" is ready  ->  collection: users`,
        tip: "Mongoose turns the model name User into a collection named users.",
      },
      {
        tag: "Model.create",
        name: "Create a Document",
        what: "Saves a new document using your model. Mongoose checks it against the schema first.",
        use: "Signup routes and any route that saves new data.",
        lang: "Node.js",
        code: `async function addUser() {
  const user = await User.create({
    name: "Ali",
    email: "ali@mail.com",
    age: 20,
  });
  console.log(user.name + " saved");
}
addUser();`,
        noPreview: true,
        out: `Ali saved`,
      },
      {
        tag: "Model.find",
        name: "Find Documents",
        what: "Searches with a filter, just like in mongosh. findById finds one document by its id.",
        use: "GET routes that list or show data.",
        lang: "Node.js",
        code: `async function listUsers() {
  const users = await User.find({ age: { $gte: 18 } }).sort({ name: 1 });
  console.log(users.length + " users found");

  const one = await User.findOne({ email: "ali@mail.com" });
  console.log(one.name);
}
listUsers();`,
        noPreview: true,
        out: `3 users found
Ali`,
      },
      {
        tag: "findByIdAndUpdate",
        name: "Update and Delete",
        what: "Find a document by its id and change or remove it in one step.",
        use: "PUT and DELETE routes of a REST API.",
        lang: "Node.js",
        code: `async function change(id) {
  const updated = await User.findByIdAndUpdate(
    id,
    { age: 21 },
    { new: true }
  );
  console.log("Age is now " + updated.age);

  await User.findByIdAndDelete(id);
  console.log("User deleted");
}`,
        noPreview: true,
        out: `Age is now 21
User deleted`,
        tip: "{ new: true } returns the updated document instead of the old one.",
      },
      {
        tag: "required / unique",
        name: "Validation Errors",
        what: "If data breaks a schema rule, Mongoose throws an error. Catch it and send a clear message.",
        use: "Stopping empty fields and duplicate emails.",
        lang: "Node.js",
        code: `async function addBad() {
  try {
    await User.create({ age: 20 });
  } catch (err) {
    console.log("Could not save: " + err.message);
  }
}
addBad();`,
        noPreview: true,
        out: `Could not save: User validation failed: name: Path 'name' is required., email: Path 'email' is required.`,
      },
    ],
  },

  {
    id: "advanced",
    title: "Advanced",
    tags: [
      {
        tag: "createIndex",
        name: "Indexes",
        what: "An index makes searches on a field much faster, like the index at the back of a book.",
        use: "Fields you search often, like email or username.",
        lang: "mongosh",
        code: `db.users.createIndex({ email: 1 }, { unique: true })`,
        noPreview: true,
        out: `email_1`,
        tip: "A unique index also stops two users from having the same email.",
      },
      {
        tag: "aggregate",
        name: "Aggregation",
        what: "Runs data through steps. $group groups documents and can count or add up values.",
        use: "Reports, like the number of users in each city.",
        lang: "mongosh",
        code: `db.users.aggregate([
  { $group: { _id: "$city", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])`,
        noPreview: true,
        out: `[
  { _id: 'Lahore', total: 2 },
  { _id: 'Karachi', total: 1 },
  { _id: 'Islamabad', total: 1 }
]`,
      },
      {
        tag: "ref / populate",
        name: "Relationships",
        what: "A document can store the id of another document. populate replaces that id with the real data.",
        use: "Showing the author of each post, or the products inside an order.",
        lang: "Node.js",
        code: `const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
const Post = mongoose.model("Post", postSchema);

async function show() {
  const post = await Post.findOne().populate("author");
  console.log(post.title + " by " + post.author.name);
}
show();`,
        noPreview: true,
        out: `My First Post by Ali`,
      },
      {
        tag: "mongodump",
        name: "Backup",
        what: "mongodump saves a copy of your database to a folder. mongorestore puts it back.",
        use: "Keeping a safe copy before big changes.",
        lang: "Terminal",
        code: `mongodump --db devdash --out backup
mongorestore backup`,
        noPreview: true,
        out: `writing devdash.users to backup/devdash/users.bson
done dumping devdash.users (4 documents)`,
      },
    ],
  },
];

export const mistakes = [
  "Forgetting $set in updateOne, which can replace the whole document.",
  "Running deleteMany with an empty filter and deleting everything.",
  "Treating _id as plain text. It is an ObjectId, so use findById or ObjectId() to compare.",
  "Forgetting await in Mongoose, so you get a Promise instead of the data.",
  "Putting the connection string and password inside the code instead of a .env file.",
  "Searching with the wrong case, because field names and values are case sensitive.",
  "Not adding an index to a field you search very often.",
];

export const practice = [
  "Create a database called shop and insert 5 products with a name, price and category.",
  "Find all products that cost between 20 and 100 and sort them from cheapest to most expensive.",
  "Increase the price of one product by 10 with $inc, then delete another product.",
  "Use aggregate to count how many products are in each category.",
  "Connect an Express app to MongoDB with Mongoose and build a full CRUD API for products.",
];
