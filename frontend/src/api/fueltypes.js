export function createFuelType(data) {
  return {
    type: data.type, // "91", "95", "Diesel"
    price: data.price,
  };
}
