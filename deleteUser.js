const users = require("../data/users");

module.exports = (req, res) => {
    const id = req.params.id;
    users.splice(id, 1);
    res.send("User deleted successfully");
};