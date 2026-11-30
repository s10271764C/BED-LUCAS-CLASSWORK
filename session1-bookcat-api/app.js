const express = require("express");
const sql = require("mssql");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the Book Category API");
});

app.get("/categories", (req, res) => {
  res.json([
    { id: 1, name: "Fiction" },
    { id: 2, name: "Non-Fiction" },
    { id: 3, name: "Biography" },
  ]);
});

app.get("/about", (req, res) => {
  res.send(
    "Hi, I am Lucas. I am learning backend development with Node.js and Express in the BED module. This is my first Book Category API.",
  );
});

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
