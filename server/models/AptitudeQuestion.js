const mongoose = require("mongoose");

const aptitudeQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },

  options: {
    type: [String],
    required: true,
  },

  answer: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    default: "Quantitative",
  },

  difficulty: {
    type: String,
    default: "Easy",
  },

  company: {
    type: String,
    default: "General",
  },
});

module.exports = mongoose.model(
  "AptitudeQuestion",
  aptitudeQuestionSchema
);