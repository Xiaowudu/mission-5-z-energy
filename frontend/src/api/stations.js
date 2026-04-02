const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchSuburbs() {
  const res = await fetch(`${API_URL}/stations/suburbs`);
  if (!res.ok) throw new Error("Unable to fetch suburbs");
  return res.json();
}

export async function searchStations(suburb, services) {
  const params = new URLSearchParams();
  if (suburb) params.append("suburb", suburb);
  if (services.length) params.append("services", services.join(","));

  const res = await fetch(`${API_URL}/stations?${params.toString()}`);
  if (!res.ok) throw new Error("Unable to fetch Z energy stations");
  return res.json();
}
