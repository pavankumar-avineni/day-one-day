import { useState } from "react"
import { useNavigate } from "react-router-dom"

import API from "../services/api"

function Register() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleRegister = async (e) => {

    e.preventDefault()

    try {

      await API.post("/auth/register", {
        name,
        email,
        password
      })

      alert("Registration successful")

      navigate("/login")

    } catch (error) {

      alert("Registration failed")

    }

  }

  return (

    <div className="flex items-center justify-center h-screen bg-gray-100">

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 shadow rounded w-96"
      >

        <h2 className="text-2xl font-bold mb-6">
          Register
        </h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-2 mb-4"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-500 text-white p-2 rounded">
          Register
        </button>

      </form>

    </div>

  )

}

export default Register