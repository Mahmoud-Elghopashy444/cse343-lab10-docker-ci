const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    description: { type: String, required: [true, "Description is required"] },
    instructor: { type: String, required: [true, "Instructor name is required"], trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Web Development", "Design", "Marketing", "Data Science", "Business", "IT & Software"],
        message: "{VALUE} is not a valid category",
      },
    },
    enrolledStudents: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
