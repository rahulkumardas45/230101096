const express = require("express");

const {
  optimizeSchedule,
} = require("../controllers/schedulingController");

const router = express.Router();

router.get("/optimize", optimizeSchedule);

module.exports = router;