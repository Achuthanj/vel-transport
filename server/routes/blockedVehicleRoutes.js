const express = require("express");

const router = express.Router();

const {
  blockVehicle,
  getBlockedVehicles,
  checkBlockedVehicle,
  unblockVehicle,
} = require("../controllers/blockedVehicleController");


// =====================================
// BLOCK VEHICLE
// POST /api/blocked-vehicles
// =====================================

router.post(
  "/",
  blockVehicle
);


// =====================================
// GET ALL BLOCKED VEHICLES
// GET /api/blocked-vehicles
// =====================================

router.get(
  "/",
  getBlockedVehicles
);


// =====================================
// CHECK VEHICLE
// GET /api/blocked-vehicles/check/:vehicleNumber
// =====================================

router.get(
  "/check/:vehicleNumber",
  checkBlockedVehicle
);


// =====================================
// UNBLOCK VEHICLE
// PUT /api/blocked-vehicles/:id/unblock
// =====================================

router.put(
  "/:id/unblock",
  unblockVehicle
);


module.exports = router;