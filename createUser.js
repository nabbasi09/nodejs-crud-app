const users = require("../data/users");

module.exports = (req, res) => {
    users.push(req.body);
    res.send("User added successfully");
};