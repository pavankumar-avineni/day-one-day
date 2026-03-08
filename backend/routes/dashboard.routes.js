const express = require("express")

const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")

const {
  dashboardSummary,
  weeklyWorkouts,
  caloriesAnalytics,
  nutritionBreakdown,
  bmiCalculator
} = require("../controllers/dashboard.controller")

router.get("/summary", authMiddleware, dashboardSummary)

router.get("/weekly-workouts", authMiddleware, weeklyWorkouts)

router.get("/calories", authMiddleware, caloriesAnalytics)

router.get("/nutrition", authMiddleware, nutritionBreakdown)

router.get("/bmi", authMiddleware, bmiCalculator)

module.exports = router