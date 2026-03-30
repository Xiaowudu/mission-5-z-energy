const API_URL = "http://localhost:5010/api/services";

export async function fetchServices() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch services");
  return res.json();
}
