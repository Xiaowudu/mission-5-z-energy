// src/api/stations.js
import { createStation } from "../../../../z-energy-app/frontend/src/types/station";

const API_URL = "http://localhost:5010/api/stations";

export async function fetchStations(filters = {}) {
  const params = new URLSearchParams(filters).toString();

  const res = await fetch(`${API_URL}?${params}`);
  if (!res.ok) throw new Error("Failed to fetch stations");

  const json = await res.json();

  // Convert backend data → frontend station objects
  return json.data.map((s) => createStation(s));
}
