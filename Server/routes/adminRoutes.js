const express = require("express");

const {
  protect,
} = require("../middleware/authMiddleware");

const adminOnly = require(
  "../middleware/adminMiddleware"
);

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  adminOnly,
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Admin dashboard access granted",
      admin: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  }
);

module.exports = router;