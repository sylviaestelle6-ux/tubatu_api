const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const allowedOrigins = [
  "https://https://tubatuguide.npmpt.com",
  "https://www.thetubatuguide.npmpt.com",
  "https://the-tubatu-guide.netlify.app",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

async function initDb() {
  if (!process.env.DATABASE_URL) {
    console.error("Missing DATABASE_URL environment variable.");
    return;
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.moa_accounts (
        id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
        email text UNIQUE NOT NULL,
        moa_handle text NOT NULL,
        password_hash text NOT NULL,
        created_at timestamptz DEFAULT now()
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.moa_comments (
        id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
        moa_handle text NOT NULL,
        topic text NOT NULL DEFAULT 'General',
        body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 300),
        created_at timestamptz DEFAULT now()
      );
    `);
    console.log("PostgreSQL tables ready.");
  } catch (err) {
    console.error("Database init error (check DATABASE_URL):", err.message);
  }
}

app.get("/", (req, res) => {
  res.json({ ok: true, service: "tubatu-api" });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "tubatu-api" });
});

app.post("/api/signup", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const rawHandle = String(req.body.moa_handle || "").trim().slice(0, 24);

    if (!email || !password || password.length < 4) {
      return res.status(400).json({ error: "Email and a password (at least 4 characters) are required." });
    }

    const existing = await pool.query(
      "SELECT id FROM public.moa_accounts WHERE email = $1",
      [email]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "Email already registered. Switch to Log In!" });
    }

    const moaHandle = rawHandle || email.split("@")[0] || "MOA";
    const passwordHash = await bcrypt.hash(password, 10);

    const created = await pool.query(
      `INSERT INTO public.moa_accounts (email, moa_handle, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, email, moa_handle`,
      [email, moaHandle, passwordHash]
    );

    res.status(201).json({
      user: created.rows[0],
      moa_handle: created.rows[0].moa_handle
    });
  } catch (err) {
    console.error("POST /api/signup error:", err);
    res.status(500).json({ error: err.message || "Could not create account." });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const found = await pool.query(
      "SELECT id, email, moa_handle, password_hash FROM public.moa_accounts WHERE email = $1",
      [email]
    );
    const account = found.rows[0];

    if (!account) {
      return res.status(401).json({ error: "Account not found. Switch to Sign Up first!" });
    }

    const valid = await bcrypt.compare(password, account.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Incorrect password." });
    }

    res.json({
      user: { id: account.id, email: account.email, moa_handle: account.moa_handle },
      moa_handle: account.moa_handle
    });
  } catch (err) {
    console.error("POST /api/login error:", err);
    res.status(500).json({ error: err.message || "Could not log in." });
  }
});

app.get("/api/comments", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, moa_handle, topic, body, created_at FROM public.moa_comments ORDER BY created_at DESC LIMIT 50"
    );
    res.json({ comments: result.rows });
  } catch (err) {
    console.error("GET /api/comments error:", err);
    res.status(500).json({ error: "Failed to load comments." });
  }
});

app.post("/api/comments", async (req, res) => {
  try {
    const handle = String(req.body.moa_handle || "").trim().slice(0, 24);
    const topic = String(req.body.topic || "General").trim().slice(0, 40);
    const body = String(req.body.body || "").trim();

    if (!handle) {
      return res.status(400).json({ error: "Please log in with an MOA handle first." });
    }
    if (!body || body.length > 300) {
      return res.status(400).json({ error: "Comment must be 1 to 300 characters." });
    }

    const result = await pool.query(
      `INSERT INTO public.moa_comments (moa_handle, topic, body)
       VALUES ($1, $2, $3)
       RETURNING id, moa_handle, topic, body, created_at`,
      [handle, topic, body]
    );

    res.status(201).json({ comment: result.rows[0] });
  } catch (err) {
    console.error("POST /api/comments error:", err);
    res.status(500).json({ error: "Failed to save comment." });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`TUBATU API running on port ${PORT}`);
  initDb();
});
