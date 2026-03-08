const User = require("../models/user.model")
const Workout = require("../models/workout.model")
const FoodLog = require("../models/food.model")

// GET ALL USERS
const getAllUsers = async (req, res) => {

  try {

    const users = await User.find({ isDeleted: false })
      .select("-password")
      .sort({ createdAt: -1 })

    res.json(users)

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



// BLOCK USER
const blockUser = async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: true },
      { new: true }
    ).select("-password")

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      })
    }

    res.json({
      message: "User blocked successfully",
      user
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



// UNBLOCK USER
const unblockUser = async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: false },
      { new: true }
    ).select("-password")

    res.json({
      message: "User unblocked",
      user
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}



// SOFT DELETE USER
const deleteUser = async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        isDeleted: true,
        deletedAt: new Date()
      },
      { new: true }
    )

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      })
    }

    res.json({
      message: "User deleted (soft delete)"
    })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}


// PLATFORM ANALYTICS
const platformAnalytics = async (req, res) => {

  try {

    const totalUsers = await User.countDocuments({
      isDeleted: false
    })

    const totalWorkouts = await Workout.countDocuments({
      isDeleted: false
    })

    const totalFoodLogs = await FoodLog.countDocuments({
      isDeleted: false
    })

    const popularWorkout = await Workout.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ])

    res.json({
      totalUsers,
      totalWorkouts,
      totalFoodLogs,
      mostPopularWorkoutCategory: popularWorkout[0]?._id || null
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    })

  }

}

module.exports = {
  getAllUsers,
  blockUser,
  unblockUser,
  deleteUser,
  platformAnalytics
}

