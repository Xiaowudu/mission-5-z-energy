const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema(
  {
    _id: Number,
    name: { type: String, required: true },
    address: { type: String, required: true },

    // suburb is what connects the search dropdown to the database
    suburb: { type: String, required: true },
    location: {
      type: { type: String, default: "Point" },
      coordinates: [Number], // [longitude, latitude]
    },

    // Array of service strings matching frontend buttons
    services: [String],

    // Fuel prices null = not available at this station
    // Query lets us filter stations that have ALL selected services
    fuelPrices: {
      z91: { type: Number, default: null },
      zx95: { type: Number, default: null },
      diesel: { type: Number, default: null },
    },
  },
  { versionKey: false, timestamps: true },
);

// Enables geospatial queries
stationSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Station", stationSchema);
