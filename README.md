# JobZilla - Job Portal Application

A simple job portal built with Node.js where recruiters can post jobs and job seekers can apply to them.

## What it does

This is a basic job posting and application system. Recruiters need to register and login to post jobs, edit them, or view applicants. Job seekers can browse all the posted jobs and apply without needing an account.

## Tech stack

- Node.js with Express for the backend
- EJS for templating
- Bootstrap 5 for styling
- Express sessions for authentication
- Multer for handling resume uploads
- Nodemailer for email confirmations

## Getting started

First, install the dependencies:

```bash
npm install
```

Then start the server:

```bash
node index.js
```

The app will be running at http://localhost:3000

## Features

**For recruiters:**
- Register and login to your account
- Post new job listings with details like location, salary, required skills
- Edit or delete your posted jobs
- View all applicants for each job
- Download applicant resumes

**For job seekers:**
- Browse all available jobs
- View detailed information about each position
- Apply to jobs by submitting name, email, contact, and resume
- Get email confirmation after applying (if configured)

## Default login

There's a test recruiter account you can use:
- Email: recruiter@example.com
- Password: password123

## Project structure

```
├── index.js              # Main server file
├── src/
│   ├── controllers/      # Request handlers
│   ├── models/           # Data models (in-memory storage)
│   ├── middlewares/      # Auth, file upload, etc.
│   └── views/            # EJS templates
└── public/
    ├── resumes/          # Uploaded resume files
    └── css/              # Stylesheets
```

## Notes

- All data is stored in memory, so it resets when you restart the server
- Email functionality needs Gmail credentials to work (currently uses placeholder values)
- Resume files are saved in the public/resumes folder

## Possible improvements

If you wanted to extend this, you could add:
- A real database instead of in-memory storage
- Password hashing for security
- Search and filter functionality for jobs
- User profile pages
- Job categories and tags
- Application status tracking

## License

Feel free to use this however you want.
