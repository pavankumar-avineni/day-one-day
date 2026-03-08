import { useEffect, useState } from "react"
import DashboardLayout from "../layout/DashboardLayout"
import API from "../services/api"

function Profile() {

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    height: "",
    weight: "",
    fitnessGoal: "",
    activityLevel: ""
  })

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: ""
  })

  const fetchProfile = async () => {

    try {

      const res = await API.get("/user/profile")

      setProfile(res.data)

    } catch (error) {
      console.error(error)
    }

  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })

  }

  const updateProfile = async (e) => {

    e.preventDefault()

    try {

      await API.put("/user/profile", profile)

      alert("Profile updated")

    } catch (error) {

      alert("Update failed")

    }

  }

  const changePassword = async (e) => {

    e.preventDefault()

    try {

      await API.put("/user/change-password", passwords)

      alert("Password changed")

      setPasswords({
        currentPassword: "",
        newPassword: ""
      })

    } catch (error) {

      alert("Password change failed")

    }

  }

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        Profile
      </h1>

      <div className="grid grid-cols-2 gap-8">

        <form
          onSubmit={updateProfile}
          className="bg-white p-6 rounded shadow"
        >

          <h2 className="text-xl font-semibold mb-4">
            Update Profile
          </h2>

          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Name"
            className="border p-2 w-full mb-3"
          />

          <input
            name="email"
            value={profile.email}
            disabled
            className="border p-2 w-full mb-3"
          />

          <input
            name="age"
            value={profile.age}
            onChange={handleChange}
            placeholder="Age"
            className="border p-2 w-full mb-3"
          />

          <input
            name="height"
            value={profile.height}
            onChange={handleChange}
            placeholder="Height"
            className="border p-2 w-full mb-3"
          />

          <input
            name="weight"
            value={profile.weight}
            onChange={handleChange}
            placeholder="Weight"
            className="border p-2 w-full mb-3"
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Update Profile
          </button>

        </form>


        <form
          onSubmit={changePassword}
          className="bg-white p-6 rounded shadow"
        >

          <h2 className="text-xl font-semibold mb-4">
            Change Password
          </h2>

          <input
            type="password"
            placeholder="Current Password"
            value={passwords.currentPassword}
            onChange={(e) =>
              setPasswords({
                ...passwords,
                currentPassword: e.target.value
              })
            }
            className="border p-2 w-full mb-3"
          />

          <input
            type="password"
            placeholder="New Password"
            value={passwords.newPassword}
            onChange={(e) =>
              setPasswords({
                ...passwords,
                newPassword: e.target.value
              })
            }
            className="border p-2 w-full mb-3"
          />

          <button className="bg-green-500 text-white px-4 py-2 rounded">
            Change Password
          </button>

        </form>

      </div>

    </DashboardLayout>

  )

}

export default Profile