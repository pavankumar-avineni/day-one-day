const mongoose = require("mongoose")

const workoutSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  workoutName: {
    type: String,
    required: true
  },

  category: {
    type: String,
    enum: ["Cardio", "Strength", "Yoga", "HIIT", "Sports"],
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  caloriesBurned: {
    type: Number
  },

  notes: {
    type: String
  },

  date: {
    type: Date,
    default: Date.now
  },

  isDeleted: {
    type: Boolean,
    default: false
  },

  deletedAt: {
    type: Date,
    default: null
  }

}, { timestamps: true })

module.exports = mongoose.model("Workout", workoutSchema)