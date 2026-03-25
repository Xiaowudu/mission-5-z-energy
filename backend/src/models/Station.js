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
