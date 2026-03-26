import mongoose from "mongoose";

const StationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    required: true,
  },

  // Fuel types (references to FuelType collection)
  fuelTypes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FuelType",
    },
  ],

  // Services (references to Service collection)
  services: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },
  ],

  // Fuel prices stored as a Map: { "91": 2.89, "95": 3.09 }
  prices: {
    type: Map,
    of: Number,
    default: {},
  },
});

export default mongoose.model("Station", StationSchema);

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
