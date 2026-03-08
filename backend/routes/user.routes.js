const express = require("express")

const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const {
  getProfile,
  updateProfile,
  changePassword
} = require("../controllers/user.controller")

router.get("/profile", authMiddleware, getProfile)

router.put("/profile", authMiddleware, updateProfile)

router.put("/change-password", authMiddleware, changePassword)

router.put(
  "/profile-image",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {

    try {

      const user = await User.findByIdAndUpdate(
        req.user.id,
        { profileImage: req.file.path },
        { new: true }
      )

      res.json({
        message: "Profile image uploaded",
        profileImage: user.profileImage
      })

    } catch (error) {

      res.status(500).json({ message: "Server error" })

    }

  }
)

module.exports = router