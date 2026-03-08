const express = require("express")

const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const adminMiddleware = require("../middleware/admin.middleware")

const {
  getAllUsers,
  blockUser,
  unblockUser,
  deleteUser,
  platformAnalytics
} = require("../controllers/admin.controller")

router.get("/users", authMiddleware, adminMiddleware, getAllUsers)

router.patch("/block-user/:id", authMiddleware, adminMiddleware, blockUser)

router.patch("/unblock-user/:id", authMiddleware, adminMiddleware, unblockUser)

router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser)

router.get("/analytics", authMiddleware, adminMiddleware, platformAnalytics)

module.exports = router