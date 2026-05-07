const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    genre: {
      type: String,
      trim: true,
      default: "Unknown",
    },
    year: {
      type: Number,
      min: [1888, "Year cannot be before 1888"], 
      max: [2100, "Year is too far in the future"],
    },
    watched: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Movie", movieSchema);
