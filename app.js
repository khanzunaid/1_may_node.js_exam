const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    const courses = ["Node.js", "MongoDB", "React", "Express"];
    res.render("index", { courses });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});