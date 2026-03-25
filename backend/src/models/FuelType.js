import mongoose from "mongoose";

const FuelTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});

export default mongoose.model("FuelType", FuelTypeSchema);
