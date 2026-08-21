const express = require("express");

const {
  subscribeNewsletter,
  getSubscribers,
  unsubscribeNewsletter,
  deleteSubscriber,
} = require(
  "../controllers/newsletterController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.post(
  "/subscribe",
  subscribeNewsletter
);

router.get(
  "/",
  protect,
  getSubscribers
);

router.put(
  "/:id/unsubscribe",
  protect,
  unsubscribeNewsletter
);

router.delete(
  "/:id",
  protect,
  deleteSubscriber
);

module.exports = router;