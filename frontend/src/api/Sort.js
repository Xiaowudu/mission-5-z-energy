const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function searchStationsWithSort(location, services, sort) {
  const params = new URLSearchParams();
  if (services?.length) {
    params.append("services", services.join(",")); 
  }
  if (sort) {
    params.append("sort", sort);
  }
  if (location) {
    params.append("location", `${location.lat},${location.lng}`);
  }
  console.log(params.toString());
  const res = await fetch(`${API_URL}/api/map/stations/sort?${params.toString()}`);
  console.log(res);
  const data = await res.json();

  if (!res.ok) throw new Error("Unable to fetch sorted stations");
  return data;
}