const express = require("express");
const axios = require("axios");
const mysql = require("mysql2");

const app = express();
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root@123", 
  database: "github_analyzer",
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed:", err);
    return;
  }
  console.log("MySQL Connected");
});

app.get("/analyze/:username", async (req, res) => { 
  try {
    const username = req.params.username;

    const response = await axios.get(
      `https://api.github.com/users/${username}`
    );

    const data = response.data;

    const sql =
      "INSERT INTO profiles(username, followers, following, public_repos) VALUES (?, ?, ?, ?)";

    db.query(
      sql,
      [
        data.login,
        data.followers,
        data.following,
        data.public_repos,
      ],
      (err) => {
        if (err) {
          return res.status(400).json({
            message: "Profile already exists or database error",
          });
        }

        res.json({
          message: "Profile analyzed and saved successfully",
          username: data.login,
          followers: data.followers,
          following: data.following,
          public_repos: data.public_repos,
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      message: "GitHub user not found",
    });
  }
});

app.get("/profiles", (req, res) => {
  db.query("SELECT * FROM profiles", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(results);
  });
});


app.get("/profiles/:username", (req, res) => {
  const username = req.params.username;

  db.query(
    "SELECT * FROM profiles WHERE username = ?",
    [username],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          message: "Profile not found",
        });
      }

      res.json(results[0]);
    }
  );
});


app.get("/", (req, res) => {
  res.send("GitHub Profile Analyzer API is running...");
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});