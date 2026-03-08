const Workout = require("../models/workout.model")
const FoodLog = require("../models/food.model")
const User = require("../models/user.model")

// DASHBOARD SUMMARY
const dashboardSummary = async (req, res) => {

  try {

    const userId = req.user.id

    const today = new Date()
    const start = new Date(today.setHours(0,0,0,0))
    const end = new Date(today.setHours(23,59,59,999))

    const todayWorkouts = await Workout.find({
      userId,
      isDeleted: false,
      date: { $gte: start, $lte: end }
    })

    const todayFoods = await FoodLog.find({
      userId,
      isDeleted: false,
      date: { $gte: start, $lte: end }
    })

    const caloriesBurned = todayWorkouts.reduce(
      (sum, w) => sum + (w.caloriesBurned || 0), 0
    )

    const caloriesConsumed = todayFoods.reduce(
      (sum, f) => sum + (f.calories || 0), 0
    )

    const workoutDuration = todayWorkouts.reduce(
      (sum, w) => sum + (w.duration || 0), 0
    )

    res.json({
      caloriesConsumed,
      caloriesBurned,
      workoutDuration
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}

// WEEKLY WORKOUT ANALYTICS
const weeklyWorkouts = async (req, res) => {

  try {

    const userId = req.user.id

    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)

    const workouts = await Workout.find({
      userId,
      isDeleted: false,
      date: { $gte: lastWeek }
    })

    const weeklyData = {}

    workouts.forEach(workout => {

      const day = workout.date.toISOString().split("T")[0]

      if (!weeklyData[day]) {
        weeklyData[day] = 0
      }

      weeklyData[day] += workout.duration

    })

    res.json(weeklyData)

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



// CALORIES ANALYTICS
const caloriesAnalytics = async (req, res) => {

  try {

    const userId = req.user.id

    const workouts = await Workout.find({
      userId,
      isDeleted: false
    })

    const foods = await FoodLog.find({
      userId,
      isDeleted: false
    })

    const caloriesBurned = workouts.reduce(
      (sum, w) => sum + (w.caloriesBurned || 0), 0
    )

    const caloriesConsumed = foods.reduce(
      (sum, f) => sum + (f.calories || 0), 0
    )

    res.json({
      caloriesConsumed,
      caloriesBurned
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}


// NUTRITION BREAKDOWN
const nutritionBreakdown = async (req, res) => {

  try {

    const foods = await FoodLog.find({
      userId: req.user.id,
      isDeleted: false
    })

    let protein = 0
    let carbs = 0
    let fats = 0

    foods.forEach(food => {

      protein += food.protein || 0
      carbs += food.carbs || 0
      fats += food.fats || 0

    })

    res.json({
      protein,
      carbs,
      fats
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



// BMI CALCULATOR
const bmiCalculator = async (req, res) => {

  try {

    const user = await User.findById(req.user.id)

    const heightMeters = user.height / 100

    const bmi = user.weight / (heightMeters * heightMeters)

    res.json({
      bmi: bmi.toFixed(2)
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



module.exports = {
  dashboardSummary,
  weeklyWorkouts,
  caloriesAnalytics,
  nutritionBreakdown,
  bmiCalculator
}