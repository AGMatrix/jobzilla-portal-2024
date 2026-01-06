import ApplicantModel from "../models/applicant.model.js";
import JobModel from "../models/job.model.js";

export default class ApplicantController {

    getApplicationForm(req,res) {
        const jobId = req.params.id;
        const job = JobModel.getById(jobId);

        if(!job) {
            return res.status(404).send('Job not found');
        }

        res.render('jobs/apply', { job, errorMessage: null });
    }
    applyToJob(req,res){
        const jobId = req.params.id;
        const { name, email, contact } = req.body;

        if(!req.file) {
            const job = JobModel.getById(jobId);
            return res.render('jobs/apply', { job, errorMessage: 'Resume upload failed. Please try again.' });
        }
    
    const resumePath = req.file.filename;
    ApplicantModel.add(jobId, name, email, contact, resumePath);
    res.redirect('/jobs');

    }

}