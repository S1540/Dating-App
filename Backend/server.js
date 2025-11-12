const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("LoveLoop Backend Running");
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const success = true;
  const message = "Login Successfull";
  res.json({ success, message });
});

app.listen(4000, () => {
  console.log(`Server running on port http://localhost:4000`);
});
