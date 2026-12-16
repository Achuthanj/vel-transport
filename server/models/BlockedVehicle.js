const mongoose = require("mongoose");

const blockedVehicleSchema = new mongoose.Schema(
  {
    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    blockedDate: {
      type: Date,
      default: Date.now,
    },

    isBlocked: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "BlockedVehicle",
  blockedVehicleSchema
);