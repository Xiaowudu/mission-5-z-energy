import Station from "../models/Station.js";

const stations = [
  {
    name: "Z Wellington Central",
    address: "123 Lambton Quay, Wellington",
    services: ["Car Wash", "EV Fast Charging", "Z Espress Coffee"],
    fuelTypes: ["91 Unleaded", "Diesel"],
    prices: {
      "91 Unleaded": 2.89,
      Diesel: 2.19,
    },
  },
  {
    name: "Z Auckland Newmarket",
    address: "10 Broadway, Newmarket, Auckland",
    services: ["Toilets", "Air & Water", "Pay at Pump"],
    fuelTypes: ["91 Unleaded", "95 Premium", "Diesel"],
    prices: {
      "91 Unleaded": 2.92,
      "95 Premium": 3.05,
      Diesel: 2.25,
    },
  },
];

async function seedStations(fuelTypes, services) {
  await Station.deleteMany({});
  
  // Map names → IDs
  const serviceMap = Object.fromEntries(services.map((s) => [s.name, s._id]));
  const fuelMap = Object.fromEntries(fuelTypes.map((f) => [f.name, f._id]));
  
  const formatted = stations.map((station) => ({
    name: station.name,
    address: station.address,
    services: station.services.map((s) => serviceMap[s]).filter(Boolean),
    fuelTypes: station.fuelTypes.map((f) => fuelMap[f]).filter(Boolean),
    prices: station.prices,
  }));
  
  const created = await Station.insertMany(formatted);
  console.log("Seeded stations:", created.length);
}

export default seedStations;
