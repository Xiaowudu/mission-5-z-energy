const FuelType = require("../models/FuelType");

exports.getFuelTypes = async () => {
  const fuelTypes = await FuelType.find().lean();
  return fuelTypes;
};
