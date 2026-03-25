import Service from "../models/Service.js";

const services = [
  { name: "Car Wash" },
  { name: "EV Fast Charging" },
  { name: "Toilets" },
  { name: "Air & Water" },
  { name: "Z Espress Coffee" },
  { name: "Pay at Pump" },
];

async function seedServices() {
  await Service.deleteMany({});
  const created = await Service.insertMany(services);
  console.log("Seeded services:", created.length);
  return created;
}

export default seedServices;
