import DashboardLayout from "../layout/DashboardLayout"
import WorkoutChart from "../components/charts/WorkoutChart"

function Dashboard() {

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Calories Consumed</h3>
          <p className="text-2xl font-bold mt-2">0</p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Calories Burned</h3>
          <p className="text-2xl font-bold mt-2">0</p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-gray-500">Workout Duration</h3>
          <p className="text-2xl font-bold mt-2">0 min</p>
        </div>
<div className="mt-10 bg-white p-6 rounded shadow">

  <h2 className="text-xl font-semibold mb-4">
    Weekly Workout Duration
  </h2>

  <WorkoutChart />

</div>

      </div>

    </DashboardLayout>

  )

}

export default Dashboard