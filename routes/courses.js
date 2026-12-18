const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");

const router = express.Router();

function checkId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Invalid course id" });
  }
  next();
}

function handleError(res, err) {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  res.status(500).json({ error: err.message });
}

router.post("/", async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    handleError(res, err);
  }
});

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.instructor) filter.instructor = req.query.instructor;
    const sort = req.query.sort === "price" ? { price: 1 } : { createdAt: -1 };
    const courses = await Course.find(filter).sort(sort);
    res.json({ count: courses.length, courses });
  } catch (err) {
    handleError(res, err);
  }
});

router.get("/:id", checkId, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json(course);
  } catch (err) {
    handleError(res, err);
  }
});

router.put("/:id", checkId, async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json(course);
  } catch (err) {
    handleError(res, err);
  }
});

router.patch("/:id/enroll", checkId, async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { $inc: { enrolledStudents: 1 } },
      { new: true }
    );
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json(course);
  } catch (err) {
    handleError(res, err);
  }
});

router.delete("/:id", checkId, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json({ message: "Course deleted", course });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
