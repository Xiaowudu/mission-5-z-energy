import mongoose from "mongoose";
import connectDB from "./src/config/db.js";
import seedFuelTypes from "./src/seed/seedFuelTypes.js";
import seedServices from "./src/seed/seedServices.js";
import seedStations from "./src/seed/seedStations.js";

(async () => {
  try {
    await connectDB();

    console.log("Seeding database...");

    const fuelTypes = await seedFuelTypes();
    const services = await seedServices();
    await seedStations(fuelTypes, services);

    console.log("Seeding complete!");
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
})();
