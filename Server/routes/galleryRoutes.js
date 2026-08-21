const express = require("express");

const {
  getGallery,
  getAllGallery,
  createGallery,
  updateGallery,
  deleteGallery,
} = require("../controllers/galleryController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getGallery);

router.get("/admin", protect, getAllGallery);

router.post("/", protect, createGallery);

router.put("/:id", protect, updateGallery);

router.delete("/:id", protect, deleteGallery);

module.exports = router;