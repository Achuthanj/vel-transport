const Booking = require("../models/Booking");
const BlockedVehicle = require("../models/BlockedVehicle");
const generateBookingNo = require("../utils/generateBookingNo");

// =============================
// CREATE BOOKING
// =============================

const createBooking = async (req, res) => {
  try {
    // =====================================
    // CHECK BLOCKED VEHICLE
    // =====================================

    const vehicleNumber = String(
      req.body.vehicleNumber || ""
    )
      .trim()
      .toUpperCase();

    const blockedVehicle = await BlockedVehicle.findOne({
      vehicleNumber,
      isBlocked: true,
    });

    if (blockedVehicle) {
      return res.status(403).json({
        success: false,
        blocked: true,
        message: `${vehicleNumber} is currently blocked.`,
        reason: blockedVehicle.reason,
        blockedDate: blockedVehicle.blockedDate,
      });
    }

    // =====================================
    // MULTIPLE ITEMS
    // =====================================

    let items = req.body.items;

    if (typeof items === "string") {
      try {
        items = JSON.parse(items);
      } catch {
        items = [items];
      }
    }

    if (!Array.isArray(items)) {
      items = [];
    }

    items = items
      .map((item) => String(item).trim())
      .filter((item) => item !== "");

    if (items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one item is required",
      });
    }

    // =====================================
    // BOOKING IMAGE / LORRY IMAGE
    // =====================================

    let imagePath = "";

    if (
      req.files &&
      req.files.image &&
      req.files.image.length > 0
    ) {
      imagePath =
        `/uploads/${req.files.image[0].filename}`;
    }

    // =====================================
    // MULTIPLE COMPANY DOCUMENTS
    // =====================================

    let documentPaths = [];

    if (
      req.files &&
      req.files.documents &&
      req.files.documents.length > 0
    ) {
      documentPaths = req.files.documents.map(
        (file) =>
          `/uploads/${file.filename}`
      );
    }

    // =====================================
    // CREATE BOOKING
    // =====================================

    const booking = new Booking({
      ...req.body,

      bookingNo: generateBookingNo(),

      vehicleNumber,

      items,

      image: imagePath,

      documents: documentPaths,

      // MANUAL BALANCE
      balance: Number(req.body.balance) || 0,
    });

    await booking.save();

    // =====================================
    // RESPONSE
    // =====================================

    res.status(201).json({
      success: true,
      message: "Booking Created Successfully",
      booking,
    });

  } catch (error) {
    console.log(
      "Create Booking Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// GET ALL BOOKINGS
// =============================

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });

  } catch (error) {
    console.log(
      "Get All Bookings Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// SEARCH BOOKINGS
// =============================

const searchBookings = async (req, res) => {
  try {
    const {
      partyName,
      vehicleNumber,
      driverCell,
      ownerCell,
      from,
      to,
    } = req.query;

    let query = {};

    // =====================================
    // PARTY NAME
    // =====================================

    if (partyName) {
      query.partyName = {
        $regex: partyName,
        $options: "i",
      };
    }

    // =====================================
    // VEHICLE NUMBER
    // =====================================

    if (vehicleNumber) {
      query.vehicleNumber = {
        $regex: vehicleNumber,
        $options: "i",
      };
    }

    // =====================================
    // DRIVER CELL
    // =====================================

    if (driverCell) {
      query.driverCell = driverCell;
    }

    // =====================================
    // OWNER CELL
    // =====================================

    if (ownerCell) {
      query.ownerCell = ownerCell;
    }

    // =====================================
    // FROM
    // =====================================

    if (from) {
      query.from = {
        $regex: from,
        $options: "i",
      };
    }

    // =====================================
    // TO
    // =====================================

    if (to) {
      query.to = {
        $regex: to,
        $options: "i",
      };
    }

    // =====================================
    // FIND BOOKINGS
    // =====================================

    const bookings = await Booking.find(query).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });

  } catch (error) {
    console.log(
      "Search Bookings Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// GET SINGLE BOOKING
// =============================

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });

  } catch (error) {
    console.log(
      "Get Booking Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// UPDATE BOOKING
// =============================

const updateBooking = async (req, res) => {
  try {

    // =====================================
    // CHECK BLOCKED VEHICLE
    // =====================================

    if (req.body.vehicleNumber) {

      const vehicleNumber = String(
        req.body.vehicleNumber
      )
        .trim()
        .toUpperCase();

      const blockedVehicle =
        await BlockedVehicle.findOne({
          vehicleNumber,
          isBlocked: true,
        });

      if (blockedVehicle) {
        return res.status(403).json({
          success: false,
          blocked: true,
          message:
            `${vehicleNumber} is currently blocked.`,
          reason:
            blockedVehicle.reason,
          blockedDate:
            blockedVehicle.blockedDate,
        });
      }

      req.body.vehicleNumber =
        vehicleNumber;
    }


    // =====================================
    // MULTIPLE ITEMS
    // =====================================

    if (req.body.items !== undefined) {

      let items = req.body.items;

      if (typeof items === "string") {
        try {
          items = JSON.parse(items);
        } catch {
          items = [items];
        }
      }

      if (!Array.isArray(items)) {
        items = [];
      }

      items = items
        .map((item) =>
          String(item).trim()
        )
        .filter(
          (item) =>
            item !== ""
        );

      if (items.length === 0) {
        return res.status(400).json({
          success: false,
          message:
            "At least one item is required",
        });
      }

      req.body.items = items;
    }


    // =====================================
    // MANUAL BALANCE
    // =====================================

    if (
      req.body.balance !== undefined
    ) {
      req.body.balance =
        Number(req.body.balance) || 0;
    }


    // =====================================
    // UPDATE BOOKING
    // =====================================

    const booking =
      await Booking.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Booking Updated Successfully",
      booking,
    });

  } catch (error) {

    console.log(
      "Update Booking Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// DELETE BOOKING
// =============================

const deleteBooking = async (req, res) => {
  try {

    const booking =
      await Booking.findByIdAndDelete(
        req.params.id
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Booking Deleted Successfully",
    });

  } catch (error) {

    console.log(
      "Delete Booking Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =============================
// EXPORT
// =============================

module.exports = {
  createBooking,
  getAllBookings,
  searchBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};