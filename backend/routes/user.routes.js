const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const User = require("../models/user.model")

const {
  getProfile,
  updateProfile,
  changePassword
} = require("../controllers/user.controller")

// Get user profile
router.get("/profile", authMiddleware, getProfile)

// Update user profile
router.put("/profile", authMiddleware, updateProfile)

// Change password
router.put("/change-password", authMiddleware, changePassword)

// Upload profile image
router.put(
  "/profile-image",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {

    try {

      if (!req.file) {
        return res.status(400).json({
          message: "No image uploaded"
        })
      }

      const user = await User.findByIdAndUpdate(
        req.user.id,
        {
          profileImage: req.file.path
        },
        { new: true }
      )

      res.json({
        message: "Profile image uploaded successfully",
        profileImage: user.profileImage
      })

    } catch (error) {

      console.error(error)

      res.status(500).json({
        message: "Server error while uploading image"
      })

    }

  }
)

module.exports = router

