const express = require("express");

const {
  uploadImage,
} = require("../controllers/uploadController");

const {
  protect,
} = require("../middleware/authMiddleware");

const adminOnly = require(
  "../middleware/adminMiddleware"
);

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post(
  "/image",
  protect,
  adminOnly,
  upload.single("image"),
  uploadImage
);

module.exports = router;