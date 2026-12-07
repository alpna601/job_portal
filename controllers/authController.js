const { addUser, findUser } = require("../models/userModel");

exports.renderLogin = (req, res) => {
  res.render("user-login");
};

exports.register = (req, res) => {
  addUser(req.body);
  res.redirect("/login");
};

exports.login = (req, res) => {
  const user = findUser(req.body.email);
  if (user && user.password === req.body.password) {
    req.session.user = user;
    // respond with JSON for AJAX/fetch clients, otherwise redirect for form submits
    if (req.xhr || (req.headers.accept && req.headers.accept.includes("application/json"))) {
      return res.json({ success: true, redirect: "/jobs" });
    }
    return res.redirect("/jobs");
  } else {
    if (req.xhr || (req.headers.accept && req.headers.accept.includes("application/json"))) {
      return res.status(401).json({ success: false, message: "Invalid login" });
    }
    return res.send("Invalid login");
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};
