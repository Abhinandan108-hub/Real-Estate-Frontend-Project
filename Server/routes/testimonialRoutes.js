const express = require("express");

const {
  getTestimonials,
  getAllTestimonials,
  createTestimonial,
  approveTestimonial,
  deleteTestimonial,
} = require(
  "../controllers/testimonialController"
);

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getTestimonials);

router.get("/all", protect, getAllTestimonials);

router.post("/", createTestimonial);

router.put(
  "/:id/approve",
  protect,
  approveTestimonial
);

router.delete(
  "/:id",
  protect,
  deleteTestimonial
);

module.exports = router;