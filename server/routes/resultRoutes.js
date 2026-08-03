const express = require("express");
const router = express.Router();
const TestResult = require("../models/TestResult");

router.post("/save-result", async (req, res) => {
  try {
    const result = await TestResult.create(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/results", async (req, res) => {
  try {
    const results = await TestResult.find();
    res.json(results);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;