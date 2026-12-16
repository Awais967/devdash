require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 5000;
const SECRET =
  process.env.JWT_SECRET || "live-karne-se-pehle-yeh-secret-badal-dein";

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  console.error("MONGO_URL nahi mila. server/.env check karein.");
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));

// ========== DATABASE MODELS ==========

const User = mongoose.model(
  "User",
  new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
      },
      password: { type: String, required: true },
      role: { type: String, default: "user" },
    },
    { timestamps: true },
  ),
);

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topic: { type: String, required: true },
    lesson: { type: String, required: true },
  },
  { timestamps: true },
);

progressSchema.index({ user: 1, topic: 1, lesson: 1 }, { unique: true });

const Progress = mongoose.model("Progress", progressSchema);

const Note = mongoose.model(
  "Note",
  new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      title: { type: String, required: true, trim: true },
      body: { type: String, default: "" },
    },
    { timestamps: true },
  ),
);

const Message = mongoose.model(
  "Message",
  new mongoose.Schema(
    {
      name: { type: String, required: true },
      email: { type: String, required: true },
      message: { type: String, required: true },
    },
    { timestamps: true },
  ),
);

// ========== HELPERS ==========

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const makeToken = (u) =>
  jwt.sign({ id: String(u._id), role: u.role }, SECRET, { expiresIn: "7d" });

const pub = (u) => ({
  id: String(u._id),
  name: u.name,
  email: u.email,
  role: u.role,
});

const noteOut = (n) => ({
  id: String(n._id),
  title: n.title,
  body: n.body,
  created_at: n.createdAt,
  updated_at: n.updatedAt,
});

const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ========== AUTH MIDDLEWARE ==========

function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      error: "please login id.",
    });
  }

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({
      error: "Session removed, log in again.",
    });
  }
}

// ========== HEALTH CHECK ==========

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.name,
    status: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// ========== SIGNUP ==========

app.post(
  "/api/auth/signup",
  wrap(async (req, res) => {
    const name = String(req.body?.name || "").trim();

    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();

    const password = String(req.body?.password || "");

    if (name.length < 2) {
      return res.status(400).json({
        error: "Name is at least 2 characters minimum.",
      });
    }

    if (!emailOk(email)) {
      return res.status(400).json({
        error: "write correct enail.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "Password at least 8 characters minimum.",
      });
    }

    if (await User.findOne({ email })) {
      return res.status(409).json({
        error: "this email is all ready registered.",
      });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });

    res.status(201).json({
      token: makeToken(user),
      user: pub(user),
    });
  }),
);

// ========== LOGIN ==========

app.post(
  "/api/auth/login",
  wrap(async (req, res) => {
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();

    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({
        error: "write email or password.",
      });
    }

    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        error: "Email or password is wrong.",
      });
    }

    res.json({
      token: makeToken(user),
      user: pub(user),
    });
  }),
);

// ========== GET CURRENT USER ==========

app.get(
  "/api/auth/me",
  auth,
  wrap(async (req, res) => {
    const user = mongoose.isValidObjectId(req.user.id)
      ? await User.findById(req.user.id)
      : null;

    if (!user) {
      return res.status(404).json({
        error: "User nahi mila.",
      });
    }

    res.json({ user: pub(user) });
  }),
);

// ========== PROGRESS ==========

app.get(
  "/api/progress",
  auth,
  wrap(async (req, res) => {
    const rows = await Progress.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    const items = rows.map((r) => ({
      topic: r.topic,
      lesson: r.lesson,
      done_at: r.createdAt,
    }));

    const byTopic = {};

    items.forEach((i) => {
      byTopic[i.topic] = (byTopic[i.topic] || 0) + 1;
    });

    res.json({
      total: items.length,
      byTopic,
      items,
    });
  }),
);

app.post(
  "/api/progress",
  auth,
  wrap(async (req, res) => {
    const topic = String(req.body?.topic || "").trim();
    const lesson = String(req.body?.lesson || "").trim();

    if (!topic || !lesson) {
      return res.status(400).json({
        error: "Topic aur lesson zaroori hain.",
      });
    }

    await Progress.updateOne(
      { user: req.user.id, topic, lesson },
      { $setOnInsert: { user: req.user.id, topic, lesson } },
      { upsert: true },
    );

    res.status(201).json({ ok: true });
  }),
);

app.delete(
  "/api/progress",
  auth,
  wrap(async (req, res) => {
    await Progress.deleteOne({
      user: req.user.id,
      topic: String(req.query.topic || ""),
      lesson: String(req.query.lesson || ""),
    });

    res.json({ ok: true });
  }),
);

// ========== NOTES ==========

app.get(
  "/api/notes",
  auth,
  wrap(async (req, res) => {
    const notes = await Note.find({
      user: req.user.id,
    }).sort({ updatedAt: -1 });

    res.json(notes.map(noteOut));
  }),
);

app.post(
  "/api/notes",
  auth,
  wrap(async (req, res) => {
    const title = String(req.body?.title || "").trim();
    const body = String(req.body?.body || "");

    if (!title) {
      return res.status(400).json({
        error: "Note ka title likhein.",
      });
    }

    const note = await Note.create({
      user: req.user.id,
      title,
      body,
    });

    res.status(201).json(noteOut(note));
  }),
);

app.put(
  "/api/notes/:id",
  auth,
  wrap(async (req, res) => {
    const title = String(req.body?.title || "").trim();
    const body = String(req.body?.body || "");

    if (!title) {
      return res.status(400).json({
        error: "Note ka title likhein.",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        error: "Note nahi mila.",
      });
    }

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { title, body },
      { new: true },
    );

    if (!note) {
      return res.status(404).json({
        error: "Note nahi mila.",
      });
    }

    res.json(noteOut(note));
  }),
);

app.delete(
  "/api/notes/:id",
  auth,
  wrap(async (req, res) => {
    if (mongoose.isValidObjectId(req.params.id)) {
      await Note.deleteOne({
        _id: req.params.id,
        user: req.user.id,
      });
    }

    res.json({ ok: true });
  }),
);

// ========== CONTACT ==========

app.post(
  "/api/contact",
  wrap(async (req, res) => {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name || !emailOk(email) || message.length < 5) {
      return res.status(400).json({
        error: "Name, or email and message is incorrect.",
      });
    }

    await Message.create({
      name,
      email,
      message: message.slice(0, 2000),
    });

    res.status(201).json({ ok: true });
  }),
);

// ========== 404 & ERROR HANDLING ==========

app.use((req, res) => {
  res.status(404).json({
    error: "Yeh address maujood nahi.",
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Server mein masla aaya.",
  });
});

// ========== MONGODB CONNECTION ==========

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL, {
      dbName: "devdash",
    });

    console.log("--------------------------------");
    console.log("MongoDB Connected Successfully!");
    console.log("Database Name:", mongoose.connection.name);
    console.log("Database Status: Connected");
    console.log("--------------------------------");

    app.listen(PORT, () => {
      console.log("Backend is running: http://localhost:" + PORT);
    });
  } catch (err) {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  }
}

startServer();
