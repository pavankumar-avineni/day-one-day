const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

const connectDB = require("./config/db")

const authRoutes = require("./routes/auth.routes")
const userRoutes = require("./routes/user.routes")
const workoutRoutes = require("./routes/workout.routes")
const foodRoutes = require("./routes/food.routes")
const dashboardRoutes = require("./routes/dashboard.routes")
const adminRoutes = require("./routes/admin.routes")

dotenv.config()

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/workouts", workoutRoutes)
app.use("/api/food", foodRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/admin", adminRoutes)

app.get("/", (req, res) => {
  res.send("DAY ONE DAY Fitness API Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})