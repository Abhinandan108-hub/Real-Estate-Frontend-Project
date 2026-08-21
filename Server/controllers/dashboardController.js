const mongoose = require("mongoose");

const getDashboardStats = async (req, res) => {
  try {
    const db = mongoose.connection.db;

    const [
      properties,
      agents,
      appointments,
      contacts,
      galleries,
      testimonials,
      newsletters,
    ] = await Promise.all([
      db.collection("properties").countDocuments(),
      db.collection("agents").countDocuments(),
      db.collection("appointments").countDocuments(),
      db.collection("contacts").countDocuments(),
      db.collection("galleries").countDocuments(),
      db.collection("testimonials").countDocuments(),
      db.collection("newsletters").countDocuments(),
    ]);

    const recentAppointments =
      await db
        .collection("appointments")
        .find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray();

    const recentContacts =
      await db
        .collection("contacts")
        .find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray();

    res.status(200).json({
      success: true,
      stats: {
        properties,
        agents,
        appointments,
        contacts,
        galleries,
        testimonials,
        newsletters,
      },
      recent: {
        appointments: recentAppointments,
        contacts: recentContacts,
      },
    });
  } catch (error) {
    console.error(
      "Dashboard stats error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};

module.exports = {
  getDashboardStats,
};