const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  contact: String,
  resumePath: { type: String, required: true },
  appliedAt: { type: Date, default: Date.now }
});

const jobSchema = new mongoose.Schema({
  job_category: String,
  job_designation: String,
  job_location: String,
  company_name: String,
  company_founded: Number,
  employees: String,
  salary: String,
  number_of_openings: Number,
  experience: String,
  skills_required: { type: [String], default: [] },
  logo: { type: String, default: "" },
  apply_by: String,
  job_posted: { type: Date, default: Date.now },
  featured: { type: Boolean, default: false },
  applicants: { type: [applicantSchema], default: [] }
}, { timestamps: true });

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
