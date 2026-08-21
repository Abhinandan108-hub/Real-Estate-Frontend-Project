const User = require("../models/User");

const getAdminProfile = async (
  req,
  res
) => {
  try {
    const admin =
      await User.findById(
        req.admin.id
      ).select("-password");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    res.status(200).json({
      success: true,
      data: admin,
    });
  } catch (error) {
    console.error(
      "Get admin profile error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch admin profile",
    });
  }
};

const updateAdminProfile = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
    } = req.body;

    const admin =
      await User.findById(
        req.admin.id
      );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    if (name) {
      admin.name = name;
    }

    if (email) {
      const existingUser =
        await User.findOne({
          email,
          _id: {
            $ne: admin._id,
          },
        });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message:
            "Email is already in use",
        });
      }

      admin.email =
        email.toLowerCase().trim();
    }

    await admin.save();

    res.status(200).json({
      success: true,
      message:
        "Admin profile updated successfully",
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error(
      "Update admin profile error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to update admin profile",
    });
  }
};

module.exports = {
  getAdminProfile,
  updateAdminProfile,
};