const users = require("../data/users");

module.exports = (req, res) => {
    res.json(users);
};