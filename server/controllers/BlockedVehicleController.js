const BlockedVehicle = require("../models/BlockedVehicle");

// =====================================
// BLOCK VEHICLE
// =====================================

const blockVehicle = async (req, res) => {
  try {
    const {
      vehicleNumber,
      reason,
    } = req.body;

    if (!vehicleNumber || !reason) {
      return res.status(400).json({
        success: false,
        message:
          "Vehicle number and reason are required",
      });
    }

    const formattedVehicle =
      vehicleNumber
        .trim()
        .toUpperCase();

    const existing =
      await BlockedVehicle.findOne({
        vehicleNumber: formattedVehicle,
        isBlocked: true,
      });

    if (existing) {
      return res.status(400).json({
        success: false,
        message:
          "Vehicle is already blocked",
      });
    }

    const blockedVehicle =
      await BlockedVehicle.findOneAndUpdate(
        {
          vehicleNumber: formattedVehicle,
        },
        {
          vehicleNumber: formattedVehicle,
          reason: reason.trim(),
          blockedDate: new Date(),
          isBlocked: true,
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
        }
      );

    res.status(201).json({
      success: true,
      message:
        "Vehicle Blocked Successfully",
      blockedVehicle,
    });

  } catch (error) {
    console.log(
      "Block Vehicle Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================
// GET ALL BLOCKED VEHICLES
// =====================================

const getBlockedVehicles = async (
  req,
  res
) => {
  try {
    const vehicles =
      await BlockedVehicle.find({
        isBlocked: true,
      }).sort({
        blockedDate: -1,
      });

    res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================
// CHECK VEHICLE
// =====================================

const checkBlockedVehicle = async (
  req,
  res
) => {
  try {
    const vehicleNumber =
      String(req.params.vehicleNumber || "")
        .trim()
        .toUpperCase();

    if (!vehicleNumber) {
      return res.status(400).json({
        success: false,
        message:
          "Vehicle number is required",
      });
    }

    const vehicle =
      await BlockedVehicle.findOne({
        vehicleNumber,
        isBlocked: true,
      });

    if (!vehicle) {
      return res.status(200).json({
        success: true,
        blocked: false,
      });
    }

    res.status(200).json({
      success: true,
      blocked: true,
      vehicle,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================
// UNBLOCK VEHICLE
// =====================================

const unblockVehicle = async (
  req,
  res
) => {
  try {
    const vehicle =
      await BlockedVehicle.findByIdAndUpdate(
        req.params.id,
        {
          isBlocked: false,
        },
        {
          new: true,
        }
      );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message:
          "Blocked vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Vehicle Unblocked Successfully",
      vehicle,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  blockVehicle,
  getBlockedVehicles,
  checkBlockedVehicle,
  unblockVehicle,
};