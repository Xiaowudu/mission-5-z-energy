// src/types/fuel.js

export function createFuelType(data) {
  return {
    type: data.type, // e.g. "91", "95", "Diesel"
    price: data.price, // e.g. 2.89
  };
}
