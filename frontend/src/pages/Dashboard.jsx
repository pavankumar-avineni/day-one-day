import { useEffect, useState } from "react"
import DashboardLayout from "../layout/DashboardLayout"
import API from "../services/api"
import WorkoutChart from "../components/charts/WorkoutChart"

function Dashboard() {

  const [summary, setSummary] = useState({
    caloriesConsumed: 0,
    caloriesBurned: 0,
    workoutDuration: 0
  })

  const [weeklyData, setWeeklyData] = useState([])

  const fetchDashboardData = async () => {

    try {

      const summaryRes = await API.get("/dashboard/summary")
      setSummary(summaryRes.data)

      const weeklyRes = await API.get("/dashboard/weekly-workouts")

      const chartData = Object.keys(weeklyRes.data).map((day) => ({
        day,
        duration: weeklyRes.data[day]
      }))

      setWeeklyData(chartData)

    } catch (error) {
      console.error(error)
    }

  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Calories Consumed</h3>
          <p className="text-2xl font-bold mt-2">
            {summary.caloriesConsumed}
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Calories Burned</h3>
          <p className="text-2xl font-bold mt-2">
            {summary.caloriesBurned}
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Workout Duration</h3>
          <p className="text-2xl font-bold mt-2">
            {summary.workoutDuration} min
          </p>
        </div>

      </div>

      <div className="mt-10 bg-white p-6 rounded shadow">

        <h2 className="text-xl font-semibold mb-4">
          Weekly Workout Duration
        </h2>

        <WorkoutChart data={weeklyData} />

      </div>

    </DashboardLayout>

  )

}

export default Dashboard