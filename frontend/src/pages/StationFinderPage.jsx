import { useState, useEffect } from "react";
import LocationInput from "../components/StationFinderPage/LocationInput";
import ServiceSelector from "../components/StationFinderPage/ServiceSelector";
import LeaveModal from "../components/StationFinderPage/LeaveModal";
import { useNavigate } from "react-router-dom";
import { searchStations } from "../api/stations";
import "./StationFinderPage.css";

export default function StationFinderPage() {
  const [location, setLocation] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [pendingNav, setPendingNav] = useState(null);
  const navigate = useNavigate();

  const locationSet = location.trim().length > 0;

  // True if user has typed a location or selected any services
  const hasSelections = locationSet || selectedServices.length > 0;

  // Intercepts the browser back button if user has made selections
  useEffect(() => {
    function handlePopState() {
      if (hasSelections) {
        // Push state back so we can show the modal before navigating
        window.history.pushState(null, "", window.location.href);
        setShowModal(true);
      }
    }

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, [hasSelections]);

  function handleServiceToggle(service) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  }

  // User confirmed they want to leave, navigate away
  function handleLeave() {
    setShowModal(false);
    navigate(pendingNav || "/");
  }

  // User wants to stay, close modal and clear pending destination
  function handleStay() {
    setShowModal(false);
    setPendingNav(null);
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

  return (
    <div className="station-finder">
      {/* Modal renders on top of everything when showModal is true */}
      {showModal && <LeaveModal onLeave={handleLeave} onStay={handleStay} />}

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
