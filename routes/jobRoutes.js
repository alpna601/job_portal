const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobControllers");
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const applicantController = require("../controllers/applicantController");

router.get("/postjob", jobController.renderNewJobForm);
router.get("/job/new", jobController.renderNewJobForm);

router.get("/jobs", jobController.getAllJobs);
router.get("/jobs/:id", jobController.getJobDetails);

// aliases matching the view links
router.get("/job/:id", jobController.getJobDetails);

router.post("/jobs", auth, upload.single("logo"), jobController.createJob);
router.post("/job", auth, upload.single("logo"), jobController.createJob);

router.post("/jobs/:id/update", auth, jobController.updateJob);
router.post("/job/update/:id", auth, jobController.updateJob);
router.get("/jobs/:id/delete", auth, jobController.deleteJob);
router.get("/job/delete/:id", auth, jobController.deleteJob);

router.get("/job/update/:id", auth, jobController.renderUpdateForm);

router.post("/apply/:id", upload.single("resume"), applicantController.applyJob);

module.exports = router;

