const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================

dotenv.config();

// ==========================================
// DATABASE CONNECTION
// ==========================================

const connectDB = require("./config/db");

// ==========================================
// ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const blockedVehicleRoutes = require("./routes/blockedVehicleRoutes");

// ==========================================
// CONNECT DATABASE
// ==========================================

connectDB();

// ==========================================
// CREATE EXPRESS APP
// ==========================================

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ==========================================
// STATIC UPLOADS FOLDER
// ==========================================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// ==========================================
// API ROUTES
// ==========================================

// AUTH

app.use(
  "/api/auth",
  authRoutes
);

// BOOKINGS

app.use(
  "/api/bookings",
  bookingRoutes
);

// BLOCKED VEHICLES

app.use(
  "/api/blocked-vehicles",
  blockedVehicleRoutes
);

// ==========================================
// DEFAULT ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.status(200).send(
    "🚛 Vel Transport API Running Successfully"
  );
});

// ==========================================
// UPLOAD TEST ROUTE
// ==========================================

app.get("/api/test-upload", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Upload folder is working",
    uploadURL:
      "http://localhost:5000/uploads/",
  });
});

// ==========================================
// 404 API ROUTE
// ==========================================

app.use((req, res, next) => {
  if (
    req.originalUrl.startsWith("/api/")
  ) {
    return res.status(404).json({
      success: false,
      message: "API route not found",
      path: req.originalUrl,
    });
  }

  next();
});

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
  console.error(
    "SERVER ERROR:",
    err
  );

  res.status(
    err.status || 500
  ).json({
    success: false,
    message:
      err.message ||
      "Internal Server Error",
  });
});

// ==========================================
// START SERVER
// ==========================================

const PORT =
  process.env.PORT || 5000;

app.listen(
  PORT,
  () => {
    console.log(
      "======================================"
    );

    console.log(
      `🚀 Server running on http://localhost:${PORT}`
    );

    console.log(
      `📁 Uploads available at http://localhost:${PORT}/uploads/`
    );

    console.log(
      `🚫 Blocked Vehicle API: http://localhost:${PORT}/api/blocked-vehicles`
    );

    console.log(
      "======================================"
    );
  }
);