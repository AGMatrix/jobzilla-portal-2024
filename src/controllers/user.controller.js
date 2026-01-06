import UserModel from '../models/user.model.js';

  export default class UserController {
    // Get registration form
    getRegister(req, res) {
      res.render('auth/register', { errorMessage: null });
    }

    // Post registration
    postRegister(req, res) {
      const { name, email, password } = req.body;

      // Check if user already exists
      const existingUser = UserModel.getByEmail(email);
      if (existingUser) {
        return res.render('auth/register', {
          errorMessage: 'Email already registered. Please login.'
        });
      }

      // Create new user
      UserModel.add(name, email, password);

      // Redirect to login page
      res.redirect('/login');
    }

    // Get login form
    getLogin(req, res) {
      res.render('auth/login', { errorMessage: null });
    }

    // Post login
    postLogin(req, res) {
      const { email, password } = req.body;

      // Validate credentials
      const user = UserModel.isValidUser(email, password);

      if (!user) {
        return res.render('auth/login', {
          errorMessage: 'Invalid email or password'
        });
      }

      // Set session
      req.session.userEmail = email;

      // Redirect to jobs page
      res.redirect('/jobs');
    }

    // Logout
    logout(req, res) {
      // Destroy session
      req.session.destroy((err) => {
        if (err) {
          console.log(err);
        }
        // Redirect to login page
        res.redirect('/login');
      });
    }
  }