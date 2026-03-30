import express from "express";

const router = express.Router();

// GET /api/stations - Get all stations
router.get("/", async (req, res) => {
  try {
    // TODO: Add your station logic here
    res.json({ message: "Stations endpoint" });
  } catch (error) {
    console.error("Station error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
