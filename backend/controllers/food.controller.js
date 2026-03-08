const FoodLog = require("../models/food.model")

// ADD FOOD
const addFood = async (req, res) => {

  try {

    const food = await FoodLog.create({
      ...req.body,
      userId: req.user.id
    })

    res.status(201).json({
      message: "Food added successfully",
      food
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// GET FOOD LOGS
const getFoodLogs = async (req, res) => {

  try {

    const { mealType, date } = req.query

    let filter = {
      userId: req.user.id,
      isDeleted: false
    }

    if (mealType) {
      filter.mealType = mealType
    }

    if (date) {
      filter.date = new Date(date)
    }

    const foods = await FoodLog.find(filter).sort({ date: -1 })

    res.json(foods)

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// UPDATE FOOD
const updateFood = async (req, res) => {

  try {

    const food = await FoodLog.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
        isDeleted: false
      },
      req.body,
      { new: true }
    )

    if (!food) {
      return res.status(404).json({
        message: "Food log not found"
      })
    }

    res.json({
      message: "Food updated",
      food
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// SOFT DELETE FOOD
const deleteFood = async (req, res) => {

  try {

    const food = await FoodLog.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
        isDeleted: false
      },
      {
        isDeleted: true,
        deletedAt: new Date()
      }
    )

    if (!food) {
      return res.status(404).json({
        message: "Food log not found"
      })
    }

    res.json({
      message: "Food deleted (soft delete)"
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// DAILY CALORIE SUMMARY
const dailyCalories = async (req, res) => {

  try {

    const today = new Date()

    const start = new Date(today.setHours(0,0,0,0))
    const end = new Date(today.setHours(23,59,59,999))

    const foods = await FoodLog.find({
      userId: req.user.id,
      isDeleted: false,
      date: { $gte: start, $lte: end }
    })

    const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0)

    res.json({
      totalCalories,
      foods
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}

module.exports = {
  addFood,
  getFoodLogs,
  updateFood,
  deleteFood,
  dailyCalories
}