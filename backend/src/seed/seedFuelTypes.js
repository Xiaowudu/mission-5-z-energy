import FuelType from "../models/FuelType.js";

const fuelTypes = [
  { name: "91 Unleaded" },
  { name: "95 Premium" },
  { name: "98 Premium" },
  { name: "Diesel" },
  { name: "EV Charging" },
];

async function seedFuelTypes() {
  await FuelType.deleteMany({});
  const created = await FuelType.insertMany(fuelTypes);
  console.log("Seeded fuel types:", created.length);
  return created;
}

export default seedFuelTypes;
