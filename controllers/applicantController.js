const Job = require("../models/jobModel");

exports.applyJob = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("Please upload a resume");
    }
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          applicants: {
            name: req.body.name,
            email: req.body.email,
            contact: req.body.contact,
            resumePath: req.file.filename
          }
        }
      },
      { new: true, runValidators: true }
    );
    if (!job) {
      return res.status(404).render("404");
    }
    return res.redirect("/jobs");
  } catch (error) {
    console.error("Could not save job application:", error.message);
    return res.status(500).send("Unable to submit application");
  }
};
