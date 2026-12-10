
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

exports.renderLogin = (req, res) => {
  res.render("user-login");
};

exports.register = async (req, res) => {
  try {
    await connectDB();

    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send("Please fill all required fields");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).send("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role || "jobseeker"
    });

    return res.redirect("/login");

  } catch (error) {
    console.error("Registration error:", error.message);
    return res.status(500).send("Registration failed. Please try again.");
  }
};

exports.login = async (req, res) => {
  try {
    await connectDB();

    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).send("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send("Invalid email or password");
    }

    req.session.regenerate((error) => {
      if (error) {
        console.error("Session error:", error.message);
        return res.status(500).send("Unable to create login session");
      }

      req.session.user = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      };

      req.session.save((saveError) => {
        if (saveError) {
          console.error("Session save error:", saveError.message);
          return res.status(500).send("Unable to save login session");
        }

        return res.redirect("/jobs");
      });
    });

  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).send("Login failed. Please try again.");
  }
};

exports.logout = (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send("Logout failed");
    }

    res.clearCookie("connect.sid");
    return res.redirect("/login");
  });
};
