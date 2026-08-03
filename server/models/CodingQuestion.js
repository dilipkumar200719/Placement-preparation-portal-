const mongoose = require("mongoose");

const codingQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  difficulty: {
    type: String,
    required: true,
  },

  company: {
    type: String,
    required: true,
  },

  problem: {
    type: String,
    required: true,
  },

  input: {
    type: String,
    required: true,
  },

  output: {
    type: String,
    required: true,
  },

  solution: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model(
  "CodingQuestion",
  codingQuestionSchema
);