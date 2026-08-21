const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const agentRoutes = require("./routes/agentRoutes");
const appointmentRoutes = require(
  "./routes/appointmentRoutes"
);
const contactRoutes = require("./routes/contactRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const testimonialRoutes = require(
  "./routes/testimonialRoutes"
);
const newsletterRoutes = require(
  "./routes/newsletterRoutes"
);
const adminRoutes = require("./routes/adminRoutes");
const settingsRoutes = require(
  "./routes/settingsRoutes"
);
const uploadRoutes = require("./routes/uploadRoutes");

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
  extended: true,
}));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Real Estate API is running",
  });
});

app.use("/api/auth", authRoutes);

app.use(
  "/api/properties",
  propertyRoutes
);

app.use("/api/agents", agentRoutes);

app.use(
  "/api/appointments",
  appointmentRoutes
);

app.use("/api/contact", contactRoutes);

app.use("/api/gallery", galleryRoutes);

app.use(
  "/api/testimonials",
  testimonialRoutes
);

app.use(
  "/api/newsletter",
  newsletterRoutes
);

app.use("/api/admin", adminRoutes);

app.use(
  "/api/settings",
  settingsRoutes
);

app.use("/api/upload", uploadRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Failed to start server:",
      error.message
    );

    process.exit(1);
  }
};

startServer();