const { getJobById } = require("../models/jobModel");

exports.applyJob = (req, res) => {
  const job = getJobById(req.params.id);

  job.applicants.push({
    applicantId: Date.now(),
    name: req.body.name,
    email: req.body.email,
    resumePath: req.file.path
  });

  res.redirect("/jobs");
};
