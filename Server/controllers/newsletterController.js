const Subscriber = require("../models/Subscriber");

const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    const existingSubscriber =
      await Subscriber.findOne({
        email: normalizedEmail,
      });

    if (existingSubscriber) {
      if (!existingSubscriber.isActive) {
        existingSubscriber.isActive = true;

        await existingSubscriber.save();

        return res.status(200).json({
          success: true,
          message: "Newsletter subscription activated",
          data: existingSubscriber,
        });
      }

      return res.status(409).json({
        success: false,
        message: "Email is already subscribed",
      });
    }

    const subscriber =
      await Subscriber.create({
        email: normalizedEmail,
      });

    res.status(201).json({
      success: true,
      message: "Subscribed successfully",
      data: subscriber,
    });
  } catch (error) {
    console.error(
      "Newsletter subscription error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to subscribe",
    });
  }
};

const getSubscribers = async (req, res) => {
  try {
    const subscribers =
      await Subscriber.find()
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    console.error(
      "Get subscribers error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch subscribers",
    });
  }
};

const unsubscribeNewsletter = async (
  req,
  res
) => {
  try {
    const subscriber =
      await Subscriber.findByIdAndUpdate(
        req.params.id,
        {
          isActive: false,
        },
        {
          new: true,
        }
      );

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscriber unsubscribed successfully",
      data: subscriber,
    });
  } catch (error) {
    console.error(
      "Unsubscribe error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to unsubscribe",
    });
  }
};

const deleteSubscriber = async (
  req,
  res
) => {
  try {
    const subscriber =
      await Subscriber.findByIdAndDelete(
        req.params.id
      );

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscriber deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete subscriber error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to delete subscriber",
    });
  }
};

module.exports = {
  subscribeNewsletter,
  getSubscribers,
  unsubscribeNewsletter,
  deleteSubscriber,
};