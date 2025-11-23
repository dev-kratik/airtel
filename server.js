const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve "public" folder
app.use(express.static("public"));

// Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "techubcreation@gmail.com",
    pass: "ktku zgcz djhd cgqh"  // Gmail App Password
  }
});

// 🔥 Render HTML on the root route "/"
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "airtel_survey.html"));
});

app.post("/submit", async (req, res) => {
  try {
    console.log("Received survey:", req.body);

    await transporter.sendMail({
      from: 'Survey System <techubcreation@gmail.com>',
      to: "techubcreation@gmail.com",
      subject: "New Customer Survey Submission",
      html: `<pre>${JSON.stringify(req.body, null, 2)}</pre>`
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
