const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const userRoutes = require("./routes/userRoutes");
app.use("/", userRoutes);

app.listen(3000, () => {
    console.log("http://localhost:3000/users");
});