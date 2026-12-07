const jobs = [];

module.exports = {
  jobs,
  addJob(job) {
    jobs.push(job);
  },
  getJobById(id) {
    return jobs.find(j => j.id == id);
  },
  deleteJob(id) {
    const index = jobs.findIndex(j => j.id == id);
    jobs.splice(index, 1);
  }
};
