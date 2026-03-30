// useFilters hook
import { useMemo } from "react";

export default function useFilters(stations, selectedFuel, selectedService) {
  // Extract unique fuel types + lowest price
  const fuelTypes = useMemo(() => {
    const map = new Map();

    stations.forEach((station) => {
      station.prices.forEach((p) => {
        if (!map.has(p.type)) {
          map.set(p.type, p.price);
        } else {
          // keep the lowest price
          map.set(p.type, Math.min(map.get(p.type), p.price));
        }
      });
    });

    return [
      { value: "", label: "All fuel types" },
      ...Array.from(map.entries()).map(([type, price]) => ({
        value: type,
        label: `${type} — $${price.toFixed(2)}`,
      })),
    ];
  }, [stations]);

  // Extract unique services
  const services = useMemo(() => {
    const serv = new Set();
    stations.forEach((station) => {
      station.services.forEach((s) => serv.add(s.name));
    });

    return [
      { value: "", label: "All services" },
      ...Array.from(serv).map((name) => ({
        value: name,
        label: name,
      })),
    ];
  }, [stations]);

  // Filter stations
  const filteredStations = useMemo(() => {
    return stations.filter((station) => {
      const fuelMatch =
        selectedFuel === "" ||
        station.prices.some((p) => p.type === selectedFuel);

      const serviceMatch =
        selectedService === "" ||
        station.services.some((s) => s.name === selectedService);

      return fuelMatch && serviceMatch;
    });
  }, [stations, selectedFuel, selectedService]);

  return { fuelTypes, services, filteredStations };
}
