const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Fetches suburbs that have a Z station from the database.
// Used to populate location input dropdown.
export async function fetchSuburbs() {
  const res = await fetch(`${API_URL}/api/stations/suburbs`);
  if (!res.ok) throw new Error("Unable to fetch suburbs");
  return res.json();
}

// Searches for stations matching a suburb and selected services.
// Results include coordinates which the map page uses for pins.
export async function searchStations(suburb, services) {
  const params = new URLSearchParams();

  if (suburb) params.append("suburb", suburb);
  if (services.length) params.append("services", services.join(","));

  const res = await fetch(`${API_URL}/api/stations?${params.toString()}`);
  if (!res.ok) throw new Error("Unable to fetch Z energy stations");
  return res.json();
}
