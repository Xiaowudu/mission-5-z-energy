import { useState } from "react";
import LocationInput from "../components/StationFinderPage/LocationInput";
import ServiceSelector from "../components/StationFinderPage/ServiceSelector";
import { useNavigate } from "react-router-dom";
import { searchStations } from "../api/stations";
import "./StationFinderPage.css";

export default function StationFinderPage() {
  const [location, setLocation] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const navigate = useNavigate();

  function handleServiceToggle(service) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  }

  async function handleSearch() {
    if (!location.trim()) {
      alert("Please enter a location first");
      return;
    }
    try {
      const results = await searchStations(location, selectedServices);
      navigate("/map", {
        state: { location, services: selectedServices, results },
      });
    } catch {
      alert("Search failed — is the backend running?");
    }
  }

  const locationSet = location.trim().length > 0;

  return (
    <div className="station-finder">
      <div className="station-finder-hero">
        <h1>Find the Z for you!</h1>
      </div>

      <div className="station-finder-body">
        <LocationInput
          location={location}
          onChange={setLocation}
          locationSet={locationSet}
        />

        <ServiceSelector
          selected={selectedServices}
          onToggle={handleServiceToggle}
          locationSet={locationSet}
        />

        <p className="privacy-note">
          By clicking Search, you agree to share your location to find nearby
          fuel stations based on your selected services and fuel type. Your
          location is used only to generate results and is never stored or
          shared.
        </p>

        <div className="search-btn-wrapper">
          <button
            className="search-btn"
            onClick={handleSearch}
            disabled={!locationSet}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
