const express = require("express");
const router = express.Router();
const Dissertation = require("../models/testimonialModel");
const nodemailer = require("nodemailer");
// Create new testimonial
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    // Validate structure
    if (!Array.isArray(data) || data.length !== 4) {
      return res
        .status(400)
        .json({ error: "Data must be an array of 4 objects." });
    }

    let [universityDetails, projectDetails, evaluation, feedback] = data;

    // ✅ Ensure remunerationAmount is handled properly
    if (projectDetails.remuneration !== "yes") {
      // If not "yes", clear the amount
      projectDetails.remunerationAmount = "";
    }

    const dissertation = new Dissertation({
      universityDetails,
      projectDetails,
      evaluation,
      feedback,
    });

    const saved = await dissertation.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add dissertation." });
  }
});

// Get all testimonials
router.get("/get", async (req, res) => {
  try {
    const AllRes = await Dissertation.find();
    res.status(200).json({ data: AllRes });
  } catch (err) {
    res.status(500).json({ Err: err.message });
  }
});

// Delete testimonial by ID
router.post("/deleted/:id", async (req, res) => {
  try {
    const deleted = await Dissertation.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Dissertation not found." });
    }
    res.json({ message: "Dissertation deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete dissertation." });
  }
});

// Get testimonial by ID
router.get("/:id", async (req, res) => {
  try {
    const testimonial = await Dissertation.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: "Testimonial not found" });
    }
    res.status(200).json(testimonial);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch testimonial" });
  }
});


// Approve / Disapprove testimonial
router.post("/approved/:id", async (req, res) => {
  try {
    const { approved } = req.body;
    if (typeof approved !== "boolean") {
      return res.status(400).json({ error: "approved must be true or false" });
    }

    const updated = await Dissertation.findByIdAndUpdate(
      req.params.id,
      { approved },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Dissertation not found." });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update approval status." });
  }
});


// POST /api/Testimonials/contact
router.post("/contact", async (req, res) => {
  const { authorEmail, name, email, message } = req.body;

  if (!authorEmail || !name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // or SMTP config
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: authorEmail,
      subject: `New message from ${name}`,
      text: message,
    });

    res.status(200).json({ message: "Email sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

module.exports = router;
