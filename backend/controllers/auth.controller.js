const User = require("../models/user.model")
const bcrypt = require("bcrypt")
const generateToken = require("../utils/jwt")

// Register User
const registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email, isDeleted: false })

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    })

    const token = generateToken(user)

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {

    res.status(500).json({ message: "Server error", error })

  }

}



// Login User
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body

    const user = await User.findOne({
      email,
      isDeleted: false
    })

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: "User is blocked" })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = generateToken(user)

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {

    res.status(500).json({ message: "Server error", error })

  }

}

module.exports = {
  registerUser,
  loginUser
}