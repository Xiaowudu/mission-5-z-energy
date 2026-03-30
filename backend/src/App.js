import express from "express";
import cors from "cors";

// Import route files
import fuelRoutes from "./routes/fuelRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import stationRoutes from "./routes/stationRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Mount routes
app.use("/api/fuel", fuelRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/stations", stationRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Z Energy API is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;
