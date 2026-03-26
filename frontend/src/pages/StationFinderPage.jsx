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

  // Toggles a service on/off in the selectedServices array
  function handleServiceToggle(service) {
    setSelectedServices(
      (prev) =>
        prev.includes(service)
          ? prev.filter((s) => s !== service) // remove if already selected
          : [...prev, service], // add if not selected
    );
  }

  async function handleSearch() {
    if (!location) {
      alert("Please enter a location first");
      return;
    }

    try {
      const results = await searchStations(location, selectedServices);

      // Pass results to the map page — map page can read from location.state
      navigate("/map", {
        state: { location, services: selectedServices, results },
      });
    } catch {
      alert("Search failed, Check backend is running!");
    }
  }

  // True as soon as the location input has any text
  // Passed to ServiceSelector to enable/disable the buttons
  const locationSet = location.trim().length > 0;

  return (
    <div className="station-finder">
      <h1>Find the Z for you!</h1>

      <LocationInput location={location} onChange={setLocation} />

      {/* locationSet tells ServiceSelector whether to grey out the buttons or not */}
      <ServiceSelector
        selected={selectedServices}
        onToggle={handleServiceToggle}
        locationSet={locationSet}
      />

      <p className="privacy-note">
        By clicking Search, you agree to share your location to find nearby fuel
        stations based on your selected services and fuel type. Your location is
        used only to generate results and is never stored or shared.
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
  );
}
