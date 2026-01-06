import express from 'express';
import ProductsController from './src/controllers/product.controller.js';
import UserController from './src/controllers/user.controller.js';
import ejsLayouts from 'express-ejs-layouts';
import path from 'path';

import session from 'express-session';
import cookieParser from 'cookie-parser';
import JobController from './src/controllers/job.controller.js';
import ApplicantController from './src/controllers/applicant.controller.js';
import auth from './src/middlewares/auth.middleware.js';
import setLastVisit from './src/middlewares/lastVisit.middleware.js';
import sendConfirmationEmail from './src/middlewares/sendEmail.middleware.js';
import { uploadFile, uploadResume } from './src/middlewares/file-upload.middleware.js';

const app = express();

app.use(express.static('public'));

const productsController = new ProductsController();
const usersController = new UserController();
const jobController = new JobController();
const applicantController = new ApplicantController();

app.set('view engine', 'ejs');
app.set('views', path.join(path.resolve(), 'src', 'views'));
app.use(ejsLayouts);

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true
    }
  })
);
app.use(setLastVisit);

app.get('/', (req,res) => {
  res.redirect('/jobs');
})

app.get('/register', usersController.getRegister.bind(usersController));
app.post('/register', usersController.postRegister.bind(usersController));
app.get('/login', usersController.getLogin.bind(usersController));
app.post('/login', usersController.postLogin.bind(usersController));
app.get('/logout', usersController.logout.bind(usersController));

app.get('/jobs', jobController.getAllJobs.bind(jobController));
app.get('/jobs/:id', jobController.getJobDetails.bind(jobController));
app.get('/jobs/:id/apply', applicantController.getApplicationForm.bind(applicantController));
app.post('/jobs/:id/apply', uploadResume.single('resume'), sendConfirmationEmail, applicantController.applyToJob.bind(applicantController));

// Protected routes for job creation and management
app.get('/jobs-create', auth, jobController.getCreateJobView.bind(jobController));
app.post('/jobs-create', auth, jobController.postCreateJob.bind(jobController));
app.get('/jobs/:id/update', auth, jobController.getUpdateJobView.bind(jobController));
app.post('/jobs/:id/update', auth, jobController.postUpdateJob.bind(jobController));
app.post('/jobs/:id/delete', auth, jobController.deleteJob.bind(jobController));
app.get('/jobs/:id/applicants', auth, jobController.getApplicants.bind(jobController));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
  console.log('Access the application at http://localhost:3000');
});
