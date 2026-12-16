const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // =============================
    // BOOKING NUMBER
    // =============================

    bookingNo: {
      type: String,
      unique: true,
    },

    // =============================
    // PARTY DETAILS
    // =============================

    partyName: {
      type: String,
      required: true,
    },

    from: {
      type: String,
      required: true,
    },

    to: {
      type: String,
      required: true,
    },

    vehicleNumber: {
      type: String,
      required: true,
    },

    // =============================
    // MULTIPLE ITEMS
    // =============================

    items: {
      type: [String],
      required: true,

      validate: {
        validator: function (value) {
          return (
            Array.isArray(value) &&
            value.length > 0
          );
        },

        message:
          "At least one item is required",
      },
    },

    // =============================
    // PAYMENT DETAILS
    // =============================

    lorryRent: {
      type: Number,
      required: true,
    },

    loadingCharges: {
      type: Number,
      default: 0,
    },

    unloadingCharges: {
      type: Number,
      default: 0,
    },

    advance: {
      type: Number,
      default: 0,
    },

    // MANUAL BALANCE
    balance: {
      type: Number,
      default: 0,
    },

    // =============================
    // CONTACT DETAILS
    // =============================

    driverCell: {
      type: String,
      required: true,
    },

    ownerCell: {
      type: String,
      required: true,
    },

    recommendCell: {
      type: String,
    },

    // =============================
    // COMMISSION
    // =============================

    commission: {
      type: Number,
      default: 0,
    },

    // =============================
    // DELIVERY DETAILS
    // =============================

    deliveryDate: {
      type: Date,
    },

    deliveryTime: {
      type: String,
    },

    // =============================
    // DRIVER / OWNER NAME
    // =============================

    driverName: {
      type: String,
    },

    ownerName: {
      type: String,
    },

    // =============================
    // LORRY IMAGE
    // =============================

    image: {
      type: String,
      default: "",
    },

    // =============================
    // MULTIPLE COMPANY DOCUMENTS
    // =============================

    documents: {
      type: [String],
      default: [],
    },
  },

  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model(
    "Booking",
    bookingSchema
  );