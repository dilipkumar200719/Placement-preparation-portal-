const mongoose = require("mongoose");

const testResultSchema = new mongoose.Schema({
  username: String,
  score: Number,
  totalQuestions: Number,
  percentage: Number,
  testType: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("TestResult", testResultSchema);