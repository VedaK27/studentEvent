const express = require("express");

const {
    registerEvent,
    getRegistrations,
} = require("../controllers/eventController");

const router = express.Router();

router.post("/", registerEvent);

router.get("/", getRegistrations);

module.exports = router;