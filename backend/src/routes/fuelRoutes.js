import express from "express";
import FuelType from "../models/FuelType.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const fuelTypes = await FuelType.find();
    res.json(fuelTypes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch fuel types" });
  }
});

export default router;
