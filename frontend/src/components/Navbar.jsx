import { useEffect, useState } from "react"
import API from "../services/api"

function Navbar() {

  const [user, setUser] = useState(null)

  const fetchUser = async () => {

    const res = await API.get("/user/profile")

    setUser(res.data)

  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (

    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h2 className="text-xl font-semibold">
        DAY ONE DAY
      </h2>

      <div className="flex items-center gap-4">

        {user?.profileImage && (

          <img
            src={`http://localhost:5000/${user.profileImage}`}
            alt="profile"
            className="w-10 h-10 rounded-full"
          />

        )}

        <button className="bg-red-500 text-white px-4 py-2 rounded">
          Logout
        </button>

      </div>

    </div>

  )

}

export default Navbar