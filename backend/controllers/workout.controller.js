const Workout = require("../models/workout.model")

// ADD WORKOUT
const addWorkout = async (req, res) => {

  try {

    const { workoutName, category, duration, caloriesBurned } = req.body

    if (!workoutName || !duration) {

      return res.status(400).json({
        message: "Workout name and duration are required"
      })

    }

    const workout = await Workout.create({
      userId: req.user.id,
      workoutName,
      category,
      duration,
      caloriesBurned
    })

    res.status(201).json(workout)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Server error while creating workout"
    })

  }

}



// GET WORKOUTS
const getWorkouts = async (req, res) => {

  try {

    const { category, date } = req.query

    let filter = {
      userId: req.user.id,
      isDeleted: false
    }

    if (category) {
      filter.category = category
    }

    if (date) {
      filter.date = new Date(date)
    }

    const workouts = await Workout.find(filter).sort({ date: -1 })

    res.json(workouts)

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// UPDATE WORKOUT
const updateWorkout = async (req, res) => {

  try {

    const workout = await Workout.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
        isDeleted: false
      },
      req.body,
      { new: true }
    )

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found"
      })
    }

    res.json({
      message: "Workout updated",
      workout
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}



// SOFT DELETE WORKOUT
const deleteWorkout = async (req, res) => {

  try {

    const workout = await Workout.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
        isDeleted: false
      },
      {
        isDeleted: true,
        deletedAt: new Date()
      },
      { new: true }
    )

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found"
      })
    }

    res.json({
      message: "Workout deleted (soft delete)"
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}

module.exports = {
  addWorkout,
  getWorkouts,
  updateWorkout,
  deleteWorkout
}