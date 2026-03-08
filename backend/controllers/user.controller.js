const User = require("../models/user.model")
const bcrypt = require("bcrypt")

// GET PROFILE
const getProfile = async (req, res) => {

  try {

    const user = await User.findOne({
      _id: req.user.id,
      isDeleted: false
    }).select("-password")

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      })
    }

    res.json(user)

  } catch (error) {

    res.status(500).json({
      message: "Server error",
      error
    })

  }

}



// UPDATE PROFILE
const updateProfile = async (req, res) => {

  try {

    const updates = req.body

    const user = await User.findOneAndUpdate(
      {
        _id: req.user.id,
        isDeleted: false
      },
      updates,
      { new: true }
    ).select("-password")

    res.json({
      message: "Profile updated successfully",
      user
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error",
      error
    })

  }

}



// CHANGE PASSWORD
const changePassword = async (req, res) => {

  try {

    const { currentPassword, newPassword } = req.body

    const user = await User.findById(req.user.id)

    const isMatch = await bcrypt.compare(currentPassword, user.password)

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect"
      })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    user.password = hashedPassword

    await user.save()

    res.json({
      message: "Password changed successfully"
    })

  } catch (error) {

    res.status(500).json({
      message: "Server error",
      error
    })

  }

}

module.exports = {
  getProfile,
  updateProfile,
  changePassword
}