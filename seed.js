require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/coursesdb";

const courses = [
  { title: "Complete Web Development Bootcamp", description: "HTML, CSS, JavaScript, React, Node.js and MongoDB from zero.", instructor: "Ahmed Hassan", price: 499, category: "Web Development", enrolledStudents: 120 },
  { title: "UI/UX Design Fundamentals", description: "Design user interfaces with Figma and design principles.", instructor: "Sara Mostafa", price: 349, category: "Design", enrolledStudents: 45 },
  { title: "Digital Marketing Masterclass", description: "SEO, social media ads and email marketing.", instructor: "Omar Khaled", price: 299, category: "Marketing" },
  { title: "Node.js and Express APIs", description: "Build REST APIs with Express, Mongoose and MongoDB.", instructor: "Ahmed Hassan", price: 399, category: "Web Development", enrolledStudents: 80 },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Course.deleteMany({});
  const created = await Course.insertMany(courses);
  console.log(`Inserted ${created.length} courses`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
