
require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const expressLayouts = require("express-ejs-layouts");
const connectDB = require("./config/db");

const app = express();

// Trust Vercel proxy for secure cookies
if (process.env.VERCEL) {
  app.set("trust proxy", 1);
}

// Upload directory
const uploadDir = process.env.VERCEL
  ? "/tmp/uploads"
  : path.join(__dirname, "uploads");

// Create upload directory
fs.mkdirSync(uploadDir, { recursive: true });

// General middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Uploaded files
app.use("/uploads", express.static(uploadDir));

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layouts/layout");

// MongoDB connection middleware
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    res.status(503).send("Database temporarily unavailable");
  }
});

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "local-development-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.VERCEL ? true : false,
      httpOnly: true,
      sameSite: "lax"
    }
  })
);

// Home route
app.get("/", (req, res) => {
  res.render("landing-page", {
    title: "Easily - Find Your Dream Job"
  });
});

// Authentication routes
app.use(require("./routes/authRoutes"));

// Job routes
app.use(require("./routes/jobRoutes"));

// Test route
app.get("/test", (req, res) => {
  res.send("SERVER OK");
});

// Local development only
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export Express app for Vercel
module.exports = app;
