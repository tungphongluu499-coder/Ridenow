const express = require("express");
const router = express.Router();
const vehicleCtrl = require("../controllers/vehicleController");
router.get("/", vehicleCtrl.getAllVehicles);
router.get("/:id", vehicleCtrl.getVehicleById);
module.exports = router;
