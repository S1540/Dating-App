const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("LoveLoop Backend Running");
});

// 🟣 Login route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // file path
  const filePath = path.join(__dirname, "UserData.txt");
  const timeStamp = new Date().toISOString();

  // user entry
  const userEntry = {
    email,
    password,
    timeStamp,
  };

  // file append logic
  fs.appendFile(filePath, JSON.stringify(userEntry) + "\n", (err) => {
    if (err) {
      console.error("Error writing to file:", err);
      return res.json({ success: false, message: "Error saving data!" });
    } else {
      console.log("User data saved successfully:", userEntry);
      return res.json({ success: true, message: "Login Successful ✅" });
    }
  });
});

// 🟩 Server start
app.listen(4000, () => {
  console.log(`🚀 Server running on http://localhost:4000`);
});
