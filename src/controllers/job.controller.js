import JobModel from '../models/job.model.js';
import ApplicantModel from '../models/applicant.model.js';

export default class JobController {
  // Get all jobs (public - job seekers can view)
  getAllJobs(req, res) {
    const jobs = JobModel.getAll();
    res.render('jobs/job-list', { jobs, userEmail: req.session.userEmail });
  }

  // Get job details (public - job seekers can view)
  getJobDetails(req, res) {
    const jobId = req.params.id;
    const job = JobModel.getById(jobId);

    if (!job) {
      return res.status(404).send('Job not found');
    }

    res.render('jobs/job-details', { job, userEmail: req.session.userEmail });
  }

  // Get create job form (protected - only recruiters)
  getCreateJobView(req, res) {
    res.render('jobs/create-job', { userEmail: req.session.userEmail });
  }

  // Post new job (protected - only recruiters)
  postCreateJob(req, res) {
    const { jobCategory, jobDesignation, jobLocation, companyName, salary, applyBy, skillsRequired, numberOfOpenings } = req.body;

    // Convert comma-separated skills to array
    const skillsArray = skillsRequired.split(',').map(skill => skill.trim());

    JobModel.add(
      jobCategory,
      jobDesignation,
      jobLocation,
      companyName,
      salary,
      applyBy,
      skillsArray,
      numberOfOpenings
    );

    res.redirect('/jobs');
  }

  // Get update job form (protected - only recruiters)
  getUpdateJobView(req, res) {
    const jobId = req.params.id;
    const job = JobModel.getById(jobId);

    if (!job) {
      return res.status(404).send('Job not found');
    }

    res.render('jobs/update-job', { job, userEmail: req.session.userEmail });
  }

  // Post updated job (protected - only recruiters)
  postUpdateJob(req, res) {
    const { id, jobCategory, jobDesignation, jobLocation, companyName, salary, applyBy, skillsRequired, numberOfOpenings, jobPosted } = req.body;

    // Convert comma-separated skills to array
    const skillsArray = typeof skillsRequired === 'string'
      ? skillsRequired.split(',').map(skill => skill.trim())
      : skillsRequired;

    const updatedJob = {
      id: parseInt(id),
      jobCategory,
      jobDesignation,
      jobLocation,
      companyName,
      salary,
      applyBy,
      skillsRequired: skillsArray,
      numberOfOpenings: parseInt(numberOfOpenings),
      jobPosted
    };

    JobModel.update(updatedJob);
    res.redirect('/jobs');
  }

  // Delete job (protected - only recruiters)
  deleteJob(req, res) {
    const jobId = req.params.id;
    JobModel.delete(jobId);
    res.redirect('/jobs');
  }

  // Get all applicants for a specific job (protected - only recruiters)
  getApplicants(req, res) {
    const jobId = req.params.id;
    const job = JobModel.getById(jobId);
    const applicants = ApplicantModel.getApplicantsByJobId(jobId);

    if (!job) {
      return res.status(404).send('Job not found');
    }

    res.render('jobs/applicants', { job, applicants, userEmail: req.session.userEmail });
  }
}
