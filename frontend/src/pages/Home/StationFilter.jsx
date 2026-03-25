// useStations hook
// TODO: Fetch and manage stations state
import { useEffect, useState } from "react";

export default function useStations() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStations() {
      try {
        const res = await fetch("http://localhost:5006/api/stations");
        const data = await res.json();
        setStations(data);
      } catch (err) {
        console.error("Failed to load stations:", err);
      } finally {
        setLoading(false);
      }
    }

    loadStations();
  }, []);

  return { stations, loading };
}
