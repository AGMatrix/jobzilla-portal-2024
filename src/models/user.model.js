export default class UserModel {
    constructor(id, name, email, password) {
      this.id = id;
      this.name = name;
      this.email = email;
      this.password = password;
    }

    static getAll() {
      return users;
    }

    static add(name, email, password) {
      const newUser = new UserModel(
        users.length + 1,
        name,
        email,
        password
      );
      users.push(newUser);
      return newUser;
    }

    static isValidUser(email, password) {
      const user = users.find(
        (u) => u.email === email && u.password === password
      );
      return user;
    }

    static getByEmail(email) {
      return users.find((u) => u.email === email);
    }
  }

  var users = [
    new UserModel(1, 'Recruiter User', 'recruiter@example.com', 'password123')
  ];
