const mongoose = require("mongoose");
const Station = require("../models/Station");
const stations = require("./StationData");
require("dotenv").config();

const command = process.argv[2];

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    if (command === "seed") {
      // Clear first to avoid duplicate key errors on re-seed
      await Station.deleteMany({});
      await Station.insertMany(stations);
      console.log(`Seeded ${stations.length} Z stations into MongoDB`);
    } else if (command === "delete") {
      await Station.deleteMany({});
      console.log("All stations deleted");
    } else {
      console.log("Usage:");
      console.log("  node src/seed/cli.js seed    — load all stations");
      console.log("  node src/seed/cli.js delete  — remove all stations");
    }

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
  });
