export default class JobModel {
  constructor(id, jobCategory, jobDesignation, jobLocation, companyName, salary, applyBy, skillsRequired, numberOfOpenings, jobPosted) {
    this.id = id;
    this.jobCategory = jobCategory;
    this.jobDesignation = jobDesignation;
    this.jobLocation = jobLocation;
    this.companyName = companyName;
    this.salary = salary;
    this.applyBy = applyBy;
    this.skillsRequired = skillsRequired;
    this.numberOfOpenings = numberOfOpenings;
    this.jobPosted = jobPosted;
  }

  static getAll() {
    return jobs;
  }

  static add(jobCategory, jobDesignation, jobLocation, companyName, salary, applyBy, skillsRequired, numberOfOpenings) {
    const newJob = new JobModel(
      jobs.length + 1,
      jobCategory,
      jobDesignation,
      jobLocation,
      companyName,
      salary,
      applyBy,
      skillsRequired,
      numberOfOpenings,
      new Date().toISOString()
    );
    jobs.push(newJob);
    return newJob;
  }

  static getById(id) {
    return jobs.find((job) => job.id == id);
  }

  static update(jobObj) {
    const index = jobs.findIndex((job) => job.id == jobObj.id);
    if (index !== -1) {
      jobs[index] = jobObj;
      return true;
    }
    return false;
  }

  static delete(id) {
    const index = jobs.findIndex((job) => job.id == id);
    if (index !== -1) {
      jobs.splice(index, 1);
      return true;
    }
    return false;
  }
}

// In-memory data structure - array to store all jobs
var jobs = [
  new JobModel(
    1,
    'Tech',
    'SDE',
    'Gurgaon HR IND Remote',
    'Coding Ninjas',
    '14-20 lpa',
    '2024-08-30',
    ['React', 'NodeJs', 'JS', 'SQL', 'MongoDB', 'Express', 'AWS'],
    5,
    '2024-08-01T00:00:00.000Z'
  ),
  new JobModel(
    2,
    'Tech',
    'Angular Developer',
    'Pune IND On-Site',
    'Go Digit',
    '6-10 lpa',
    '2024-09-30',
    ['Angular', 'JS', 'SQL', 'MongoDB', 'Express', 'AWS'],
    3,
    '2024-08-10T00:00:00.000Z'
  ),
  new JobModel(
    3,
    'Tech',
    'SDE',
    'Bangalore IND',
    'Juspay',
    '20-26 lpa',
    '2024-11-30',
    ['React', 'NodeJs', 'JS', 'SQL', 'MongoDB', 'Express', 'AWS'],
    2,
    '2024-08-15T00:00:00.000Z'
  ),
];
