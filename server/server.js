
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const User = require("./models/User");
const Job = require("./models/Job");
const Application = require("./models/Application");
const AptitudeQuestion = require("./models/AptitudeQuestion");
const CodingQuestion =
  require("./models/CodingQuestion");
const Result = require("./models/Result");

const resultRoutes = require("./routes/resultRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", resultRoutes);

// ======================
// Home Route
// ======================
app.get("/", (req, res) => {
  res.send("Placement Backend Running");
});

// ======================
// Add Aptitude Question
// ======================
app.post("/aptitude", async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);
    console.log("MODEL:", AptitudeQuestion);

    const question = new AptitudeQuestion({
      question: req.body.question,
      options: req.body.options,
      answer: req.body.answer,
      category: req.body.category,
      difficulty: req.body.difficulty,
    });

    await question.save();

    res.json({
      success: true,
      message: "Question Added Successfully",
      question,
    });
  } catch (error) {
    console.log("APTITUDE ERROR:");
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================
// Login
// ======================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password,
    });

    if (user) {
      res.json({
        success: true,
        message: "Login Successful",
        user,
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ======================
// Add Job
// ======================
app.post("/jobs", async (req, res) => {
  try {
    const job = await Job.create(req.body);

    res.json({
      success: true,
      message: "Job Added Successfully",
      job,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error Adding Job",
    });
  }
});

// ======================
// Get All Jobs
// ======================
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();

    res.json(jobs);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error Fetching Jobs",
    });
  }
});

// ======================
// Apply Job
// ======================
app.post("/apply", async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.json({
      success: true,
      message: "Application Submitted Successfully",
      application,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Application Failed",
    });
  }
});


// ======================
// Get All Aptitude Questions
// ======================
app.get("/aptitude", async (req, res) => {
  try {
    const questions =
      await AptitudeQuestion.find();

    res.json(questions);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error Fetching Questions",
    });
  }
});
// ======================
// Update Aptitude Question
// ======================
app.put("/aptitude/:id", async (req, res) => {
  try {
    const updatedQuestion =
      await AptitudeQuestion.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json({
      success: true,
      message: "Question Updated Successfully",
      question: updatedQuestion,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


app.delete("/aptitude/:id", async (req, res) => {
  try {
    await AptitudeQuestion.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Question Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



//create coding questions
app.post("/coding", async (req, res) => {
  try {
    const question = await CodingQuestion.create(
      req.body
    );

    res.json({
      success: true,
      message: "Coding Question Added",
      question,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
//GET Coding Questions
app.get("/coding", async (req, res) => {
  try {
    const questions =
      await CodingQuestion.find();

    res.json(questions);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

//update coding questionss
app.put("/coding/:id", async (req, res) => {
  try {
    const updatedQuestion =
      await CodingQuestion.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json({
      success: true,
      question: updatedQuestion,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

//delet coding question
app.delete("/coding/:id", async (req, res) => {
  try {
    await CodingQuestion.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Coding Question Deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


app.post("/submit-aptitude", async (req, res) => {
  try {
    const { userId, answers } = req.body;

    const questions =
      await AptitudeQuestion.find();

    let score = 0;

    questions.forEach((q) => {
      if (answers[q._id] === q.answer) {
        score++;
      }
    });

    await Result.create({
      userId,
      score,
      total: questions.length,
      testType: "Aptitude",
    });

    res.json({
      success: true,
      score,
      total: questions.length,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


app.get("/results", async (req, res) => {
  try {
    const results =
      await Result.find()
        .populate("userId");

    res.json(results);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// ======================
// Start Server
// ======================
app.listen(process.env.PORT, () => {
  console.log(
    `Server Running on Port ${process.env.PORT}`
  );
});


