const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");

const app = express();

// parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// enable CORS for development (adjust origin in production)
app.use(cors());

// serve static files
app.use(express.static("public"));
// serve uploaded files (resumes, logos)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/layout");

// session
app.use(session({
  secret: "jobportal",
  resave: false,
  saveUninitialized: true
}));

// routes
app.get("/", (req, res) => {
  res.render("landing-page", { title: "Easily - Find Your Dream Job" });
});
app.use(require("./routes/authRoutes"));
app.use(require("./routes/jobRoutes"));

// test route (IMPORTANT)
app.get("/test", (req, res) => {
  res.send("SERVER OK");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
