export default class ApplicantModel {
  constructor(id, jobId, name, email, contact, resumePath) {
    this.id = id;
    this.jobId = jobId;
    this.name = name;
    this.email = email;
    this.contact = contact;
    this.resumePath = resumePath;
  }

  static getAll() {
    return applicants;
  }

  static add(jobId, name, email, contact, resumePath) {
    const newApplicant = new ApplicantModel(
      applicants.length + 1,
      jobId,
      name,
      email,
      contact,
      resumePath
    );
    applicants.push(newApplicant);
    return newApplicant;
  }

  static getApplicantsByJobId(jobId) {
    return applicants.filter((applicant) => applicant.jobId == jobId);
  }

  static getById(id) {
    return applicants.find((applicant) => applicant.id == id);
  }
}

// In-memory data structure - array to store all applicants
var applicants = [];
