import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

import API from "../services/api"
import { loginSuccess } from "../redux/authSlice"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const res = await API.post("/auth/login", {
        email,
        password
      })

      const { token, user } = res.data

      localStorage.setItem("token", token)

      dispatch(loginSuccess({ token, user }))

      navigate("/dashboard")

    } catch (error) {

      alert("Login failed")

    }

  }

  return (

    <div className="flex items-center justify-center h-screen bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 shadow rounded w-96"
      >

        <h2 className="text-2xl font-bold mb-6">
          Login
        </h2>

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

        <button
  className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
>
  Login
</button>

      </form>

    </div>

  )

}

export default Login