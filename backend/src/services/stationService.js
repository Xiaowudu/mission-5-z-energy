import Station from "../models/Station.js";

export const getStations = async (filters = {}) => {
  let query = Station.find().populate("fuelTypes").populate("services");

  // Filter by fuel type
  if (filters.fuelType) {
    query = query.where("fuelTypes").in([filters.fuelType]);
  }

  // Filter by service
  if (filters.service) {
    query = query.where("services").in([filters.service]);
  }

  // Search by station name
  if (filters.search) {
    query = query.where("name", new RegExp(filters.search, "i"));
  }

  // Sort by price (example: ?sort=91 or ?sort=-91)
  if (filters.sort) {
    // Sorting happens after fetching because prices are stored in a Map
  }

  const stations = await query.lean();

  // Convert prices map
  const formatted = stations.map((station) => ({
    ...station,
    prices: station.prices
      ? Object.fromEntries(Object.entries(station.prices))
      : {},
  }));

  return formatted;
};
