require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    subject: { type: String, trim: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

const Message = mongoose.model("Message", messageSchema);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "not connected"
  });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject = "", message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Please complete all required fields." });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: "The contact database is not connected yet. Please try again later."
      });
    }

    await Message.create({ name, email, subject, message });
    return res.status(201).json({ success: true, message: "Your message has been sent successfully!" });
  } catch (error) {
    console.error("Contact form error:", error.message);
    return res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function startServer() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("MongoDB connected successfully.");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      console.log("The website will still start, but contact form submissions need MongoDB.");
    }
  } else {
    console.log("MONGODB_URI is missing. Add it to your .env file to enable message storage.");
  }

  app.listen(PORT, () => {
    console.log(`Nivetha AI Universe is running at http://localhost:${PORT}`);
  });
}

startServer();
