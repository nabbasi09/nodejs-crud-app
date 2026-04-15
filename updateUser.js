const users = require("../data/users");

module.exports = (req, res) => {
    const id = req.params.id;
    users[id] = req.body;
    res.send("User updated successfully");
};