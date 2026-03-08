import { useEffect, useState } from "react"
import DashboardLayout from "../layout/DashboardLayout"
import API from "../services/api"

function Workouts() {

  const [workouts, setWorkouts] = useState([])
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    workoutName: "",
    category: "Cardio",
    duration: "",
    caloriesBurned: ""
  })

  const fetchWorkouts = async () => {

    try {

      const res = await API.get("/workouts")

      setWorkouts(res.data)

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    fetchWorkouts()

  }, [])

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const submitWorkout = async (e) => {

    e.preventDefault()

    if (!form.workoutName || !form.duration) {
      alert("Workout name and duration required")
      return
    }

    try {

      if (editingId) {

        await API.put(`/workouts/${editingId}`, form)

        setEditingId(null)

      } else {

        await API.post("/workouts", form)

      }

      setForm({
        workoutName: "",
        category: "Cardio",
        duration: "",
        caloriesBurned: ""
      })

      fetchWorkouts()

    } catch (error) {

      console.error(error)

      alert("Failed to save workout")

    }

  }

  const editWorkout = (workout) => {

    setEditingId(workout._id)

    setForm({
      workoutName: workout.workoutName,
      category: workout.category,
      duration: workout.duration,
      caloriesBurned: workout.caloriesBurned
    })

  }

  const deleteWorkout = async (id) => {

    if (!window.confirm("Delete this workout?")) return

    try {

      await API.delete(`/workouts/${id}`)

      fetchWorkouts()

    } catch (error) {

      console.error(error)

    }

  }

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Workouts
      </h1>

      <form
        onSubmit={submitWorkout}
        className="bg-white p-6 rounded shadow mb-8"
      >

        <div className="grid grid-cols-4 gap-4">

          <input
            name="workoutName"
            placeholder="Workout Name"
            value={form.workoutName}
            onChange={handleChange}
            className="border p-2"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border p-2"
          >

            <option>Cardio</option>
            <option>Strength</option>
            <option>Yoga</option>
            <option>HIIT</option>
            <option>Sports</option>

          </select>

          <input
            name="duration"
            placeholder="Duration (minutes)"
            value={form.duration}
            onChange={handleChange}
            className="border p-2"
          />

          <input
            name="caloriesBurned"
            placeholder="Calories Burned"
            value={form.caloriesBurned}
            onChange={handleChange}
            className="border p-2"
          />

        </div>

        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">

          {editingId ? "Update Workout" : "Add Workout"}

        </button>

      </form>

      <div className="bg-white shadow rounded">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">Workout</th>
              <th className="p-3">Category</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Calories</th>
              <th className="p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {workouts.map((w) => (

              <tr key={w._id} className="border-t">

                <td className="p-3">{w.workoutName}</td>
                <td className="p-3">{w.category}</td>
                <td className="p-3">{w.duration}</td>
                <td className="p-3">{w.caloriesBurned}</td>

                <td className="p-3 flex gap-3">

                  <button
                    onClick={() => editWorkout(w)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteWorkout(w._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  )

}

export default Workouts