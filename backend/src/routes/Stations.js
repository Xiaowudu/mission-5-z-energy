// Hunters Branch

const express = require("express");
const router = express.Router();
const Station = require("../models/Station");

// Returns stations matching suburb and ALL selected services.
// Map page calls this same endpoint to get coordinates for pins.
router.get("/", async (req, res) => {
  const { suburb, services } = req.query;

  try {
    let query = {};

    // Filter by suburb, case-insensitive
    if (suburb && suburb.trim()) {
      query.suburb = { $regex: suburb.trim(), $options: "i" };
    }

    // Filter by services, station must have ALL selected services
    if (services) {
      const serviceList = services.split(",").filter(Boolean);
      if (serviceList.length > 0) {
        query.services = { $all: serviceList };
      }
    }

    const stations = await Station.find(query);
    res.json(stations);
  } catch (err) {
    res.status(500).json({ error: "Search failed", details: err.message });
  }
});

// Returns unique list of suburbs that have a Z station.
// Frontend dropdown uses this so it stays in sync with the database.
router.get("/suburbs", async (req, res) => {
  try {
    const suburbs = await Station.distinct("suburb");
    res.json(suburbs.sort());
  } catch (err) {
    res
      .status(500)
      .json({ error: "Could not fetch suburbs", details: err.message });
  }
});

module.exports = router;
