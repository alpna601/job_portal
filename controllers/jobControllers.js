const Job = require("../models/jobModel");

function normalizeSkills(skills) {
  if (!skills) {
    return [];
  }
  return Array.isArray(skills) ? skills : [skills];
}

exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.render("list-all-jobs", { jobs });
  } catch (error) {
    console.error("Could not load jobs:", error.message);
    res.status(500).send("Unable to load jobs");
  }
};

exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).render("404");
    }
    return res.render("job-details", { data: job, user: req.session.user });
  } catch (error) {
    console.error("Could not load job:", error.message);
    return res.status(400).send("Invalid job ID");
  }
};

exports.createJob = async (req, res) => {
  try {
    await Job.create({
      ...req.body,
      skills_required: normalizeSkills(req.body.skills_required),
      applicants: [],
      logo: req.file ? `uploads/${req.file.filename}` : ""
    });
    return res.redirect("/jobs");
  } catch (error) {
    console.error("Could not create job:", error.message);
    return res.status(500).send("Unable to create job");
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).render("404");
    }
    Object.assign(job, req.body, {
      skills_required: normalizeSkills(req.body.skills_required)
    });
    await job.save();
    return res.redirect("/jobs");
  } catch (error) {
    console.error("Could not update job:", error.message);
    return res.status(400).send("Unable to update job");
  }
};

exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    return res.redirect("/jobs");
  } catch (error) {
    console.error("Could not delete job:", error.message);
    return res.status(400).send("Unable to delete job");
  }
};

exports.renderUpdateForm = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).render("404");
    }
    return res.render("update-job", { job });
  } catch (error) {
    console.error("Could not load job for update:", error.message);
    return res.status(400).send("Invalid job ID");
  }
};

exports.renderNewJobForm = (req, res) => {
  res.render("new-job");
};
