const express = require("express");
const router = express.Router();

const InterviewExperience = require(
  "../models/InterviewExperience"
);

router.get("/", async (req, res) => {
  try {
    const experiences =
      await InterviewExperience.find().sort({
        createdAt: -1,
      });

    res.json(experiences);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.post("/", async (req, res) => {
  try {
    const experience =
      await InterviewExperience.create(req.body);

    res.json(experience);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await InterviewExperience.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;
