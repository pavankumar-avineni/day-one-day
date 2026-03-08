import { Link } from "react-router-dom"

function Sidebar() {

  return (

    <div className="w-64 bg-gray-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        DAY ONE DAY
      </h1>

      <nav className="flex flex-col gap-5 text-gray-300">

        <Link
          to="/dashboard"
          className="hover:text-white transition"
        >
          Dashboard
        </Link>

        <Link
          to="/workouts"
          className="hover:text-white transition"
        >
          Workouts
        </Link>

        <Link
          to="/nutrition"
          className="hover:text-white transition"
        >
          Nutrition
        </Link>

        <Link
          to="/profile"
          className="hover:text-white transition"
        >
          Profile
        </Link>

      </nav>

    </div>

  )
}

export default Sidebar