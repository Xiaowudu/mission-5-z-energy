const express = require("express");
const router = express.Router();
const Station = require("../models/Station");

const FUEL_TYPES = ["z91", "zx95", "diesel"];

const getFuelType = (services) => {
  for (const service of services) {
    const lower = service.toLowerCase();
    const match = FUEL_TYPES.find(fuel => lower.includes(fuel));
    if (match) return match;
  }
  return null;
};

router.get("/stations/sort", async (req, res) => {
  const { location, services, sort } = req.query;

  try {
    let query = {};
    let fuelType = null;
    // Filter by services, station must have ALL selected services
    if (services) {
      const serviceList = services.split(",").filter(Boolean);
      if (serviceList.length > 0) {
        query.services = { $all: serviceList };
      }
      fuelType = getFuelType(serviceList);
    }

    if(sort==="price") {
      if (!fuelType) {
        return res.status(400).json({ error: "Sorting by price requires a fuel type in services" });
      }
      const stations = await Station.find(query).sort({ [`fuelPrices.${fuelType}`]: 1 }).limit(3);
      return res.json(stations);
    }

    if(sort==="distance") {
      if (!location) {
        return res.status(400).json({ error: "Sorting by distance requires location parameter" });
      }
      const [lat, lng] = location.split(",").map(Number);
      if (isNaN(lat) || isNaN(lng)) {
        return res.status(400).json({ error: "Invalid location format. Use lat,lng" });
      }
      const stations = await Station.find(query);
      stations.forEach(station => {
        const dLat = station.location.coordinates[1] - lat;
        const dLng = station.location.coordinates[0] - lng;
        station.distance = Math.sqrt(dLat * dLat + dLng * dLng);
      });

      stations.sort((a, b) => a.distance - b.distance);
      return res.json(stations.slice(0,3));
    }

    const stations = await Station.find(query).limit(3);
    return res.json(stations);

  } catch (err) {
    res.status(500).json({ error: "Search failed", details: err.message });
  }
});

module.exports = router;