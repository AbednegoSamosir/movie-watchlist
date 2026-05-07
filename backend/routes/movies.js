const express = require("express");
const Movie = require("../models/Movie");

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const { title, genre, year } = req.body;
    const movie = await Movie.create({ title, genre, year });
    res.status(201).json(movie);
  } catch (err) {
   
    res.status(400).json({ error: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Movie not found" });
    }
    res.json({ message: "Movie deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
