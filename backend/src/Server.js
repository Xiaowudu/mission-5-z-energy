const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const stationRoutes = require("./routes/Stations"); // ← waiting on Hunter's fix
const mapRoutes = require("./routes/MapRoutes");
const app = express();
const PORT = process.env.PORT || 5010;

app.use(cors());
app.use(express.json());


app.use("/api/stations", stationRoutes);
app.use("/api/map", mapRoutes);


app.use("/api/ai", require("./routes/ai"));

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
