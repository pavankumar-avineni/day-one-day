import { useEffect, useState } from "react"
import DashboardLayout from "../layout/DashboardLayout"
import API from "../services/api"

function Nutrition() {

  const [foods, setFoods] = useState([])

  const [form, setForm] = useState({
    foodName: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    grams: "",
    mealType: "Breakfast"
  })

  const fetchFoods = async () => {

    const res = await API.get("/food")

    setFoods(res.data)

  }

  useEffect(() => {

    fetchFoods()

  }, [])

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const addFood = async (e) => {

    e.preventDefault()

    if (!form.foodName || !form.calories) {
      alert("Food name and calories required")
      return
    }

    await API.post("/food", form)

    setForm({
      foodName: "",
      calories: "",
      protein: "",
      carbs: "",
      fats: "",
      grams: "",
      mealType: "Breakfast"
    })

    fetchFoods()

  }

  const deleteFood = async (id) => {

    await API.delete(`/food/${id}`)

    fetchFoods()

  }

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Nutrition Tracker
      </h1>

      <form
        onSubmit={addFood}
        className="bg-white p-6 rounded shadow mb-8"
      >

        <div className="grid grid-cols-4 gap-4">

          <input
            name="foodName"
            placeholder="Food Name"
            value={form.foodName}
            onChange={handleChange}
            className="border p-2"
          />

          <input
            name="calories"
            placeholder="Calories"
            value={form.calories}
            onChange={handleChange}
            className="border p-2"
          />

          <input
            name="protein"
            placeholder="Protein"
            value={form.protein}
            onChange={handleChange}
            className="border p-2"
          />

          <select
            name="mealType"
            value={form.mealType}
            onChange={handleChange}
            className="border p-2"
          >

            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snack</option>

          </select>

        </div>

        <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded">
          Add Food
        </button>

      </form>

      <div className="bg-white shadow rounded">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">Food</th>
              <th className="p-3">Calories</th>
              <th className="p-3">Protein</th>
              <th className="p-3">Meal</th>
              <th className="p-3">Action</th>

            </tr>

          </thead>

          <tbody>

            {foods.map((f) => (

              <tr key={f._id} className="border-t">

                <td className="p-3">{f.foodName}</td>
                <td className="p-3">{f.calories}</td>
                <td className="p-3">{f.protein}</td>
                <td className="p-3">{f.mealType}</td>

                <td className="p-3">

                  <button
                    onClick={() => deleteFood(f._id)}
                    className="text-red-500"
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

export default Nutrition