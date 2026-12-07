const users = [];

module.exports = {
  users,
  addUser(user) {
    users.push(user);
  },
  findUser(email) {
    return users.find(u => u.email === email);
  }
};
