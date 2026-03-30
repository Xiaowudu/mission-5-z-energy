// src/types/station.js
import { createService } from "./service";
import { createFuelType } from "./fuel";

export function createStation(data) {
  return {
    id: data.id,
    name: data.name,
    address: data.address,

    services: Array.isArray(data.services)
      ? data.services.map((s) => createService(s))
      : [],

    // FIX: Convert backend Map -> array of { type, price }
    prices: data.prices
      ? Object.entries(data.prices).map(([type, price]) =>
          createFuelType({ type, price }),
        )
      : [],
  };
}
