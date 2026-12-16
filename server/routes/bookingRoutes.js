const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");

const {
  createBooking,
  getAllBookings,
  searchBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
} = require("../controllers/bookingController");

// ==============================
// MULTER STORAGE
// ==============================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        "-" +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname)
    );
  },
});

// ==============================
// MULTER UPLOAD
// ==============================

const upload = multer({
  storage,
});

// =============================
// CREATE BOOKING
// =============================

router.post(
  "/",
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "documents",
      maxCount: 20,
    },
  ]),
  createBooking
);

// =============================
// SEARCH BOOKINGS
// =============================

router.get(
  "/search",
  searchBookings
);

// =============================
// GET SINGLE BOOKING
// =============================

router.get(
  "/:id",
  getBookingById
);

// =============================
// GET ALL BOOKINGS
// =============================

router.get(
  "/",
  getAllBookings
);

// =============================
// UPDATE BOOKING
// =============================

router.put(
  "/:id",
  updateBooking
);

// =============================
// DELETE BOOKING
// =============================

router.delete(
  "/:id",
  deleteBooking
);

module.exports = router;