const mongoose = require("mongoose")

const foodSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  foodName: {
    type: String,
    required: true
  },

  calories: {
    type: Number,
    required: true
  },

  protein: {
    type: Number
  },

  carbs: {
    type: Number
  },

  fats: {
    type: Number
  },

  grams: {
    type: Number
  },

  mealType: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner", "Snack"],
    required: true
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

module.exports = mongoose.model("FoodLog", foodSchema)