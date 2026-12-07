const { jobs, addJob, getJobById, deleteJob } = require("../models/jobModel");

exports.getAllJobs = (req, res) => {
  res.render("list-all-jobs", { jobs });
};

exports.getJobDetails = (req, res) => {
  const job = getJobById(req.params.id);
  if (!job) {
    return res.status(404).render("404");
  }
  res.render("job-details", { data: job, user: req.session.user });
};

exports.createJob = (req, res) => {
  addJob({
    ...req.body,
    id: Date.now(),
    applicants: [],
    logo: req.file ? req.file.path.replace(/\\/g, "/") : ""
  });
  res.redirect("/jobs");
};

exports.updateJob = (req, res) => {
  const job = getJobById(req.params.id);
  Object.assign(job, req.body);
  res.redirect("/jobs");
};

exports.deleteJob = (req, res) => {
  deleteJob(req.params.id);
  res.redirect("/jobs");
};

exports.renderUpdateForm = (req, res) => {
  const job = getJobById(req.params.id);
  res.render("update-job", { job });
};

exports.renderNewJobForm = (req, res) => {
  res.render("new-job");
};
