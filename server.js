import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import Task from "./models/Task.js";

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/todolistDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.render("index", { tasks });
});

app.post("/add", async (req, res) => {
  const task = new Task({ name: req.body.task });
  await task.save();
  res.redirect("/");
});

app.post("/toggle/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed; // toggle ✅ ❌
  await task.save();
  res.redirect("/");
});

app.post("/delete/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
