const express = require("express")

const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")

const {
  addFood,
  getFoodLogs,
  updateFood,
  deleteFood,
  dailyCalories
} = require("../controllers/food.controller")

router.post("/", authMiddleware, addFood)

router.get("/", authMiddleware, getFoodLogs)

router.get("/daily-calories", authMiddleware, dailyCalories)

router.put("/:id", authMiddleware, updateFood)

router.delete("/:id", authMiddleware, deleteFood)

module.exports = router