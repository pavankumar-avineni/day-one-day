const express = require("express")

const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")

const {
  addWorkout,
  getWorkouts,
  updateWorkout,
  deleteWorkout
} = require("../controllers/workout.controller")

router.post("/", authMiddleware, addWorkout)

router.get("/", authMiddleware, getWorkouts)

router.put("/:id", authMiddleware, updateWorkout)

router.delete("/:id", authMiddleware, deleteWorkout)

module.exports = router