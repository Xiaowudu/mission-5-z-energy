import { useState, useEffect } from "react";
import LocationInput from "../components/StationFinderPage/LocationInput";
import ServiceSelector from "../components/StationFinderPage/ServiceSelector";
import LeaveModal from "../components/StationFinderPage/LeaveModal";
import { useNavigate } from "react-router-dom";
import { searchStations } from "../api/stations";
import styles from "./StationFinderPage.module.css";

export default function StationFinderPage() {
  // Stores what the user typed in the location input
  const [location, setLocation] = useState("");
  // Stores the array of service ids the user has selected
  const [selectedServices, setSelectedServices] = useState([]);
  // Controls whether the leave modal is visible
  const [showModal, setShowModal] = useState(false);
  // Stores where the user was trying to navigate when the modal triggered
  const [pendingNav, setPendingNav] = useState(null);

  const navigate = useNavigate();

  // True as soon as the user has typed anything, drives the whole page
  const locationSet = location.trim().length > 0;

  // True if the user has a location or services selected
  // Used to decide whether to show the leave modal
  const hasSelections = locationSet || selectedServices.length > 0;

  // Intercepts the browser back button if the user has made selections ***
  // Without this the user could accidentally lose their search by pressing back, common in mobile
  useEffect(() => {
    function handlePopState() {
      if (hasSelections) {
        // Push state forward to cancel the back navigation
        window.history.pushState(null, "", window.location.href); // force stay
        setShowModal(true); // show the modal
      }
    }

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    // Cleanup, removes the listener when the component unmounts
    return () => window.removeEventListener("popstate", handlePopState);
  }, [hasSelections]);

  // Toggles a service on or off in the selectedServices array
  function handleServiceToggle(service) {
    setSelectedServices(
      (prev) =>
        prev.includes(service)
          ? prev.filter((s) => s !== service) // remove if already selected
          : [...prev, service], // add if not selected
    );
  }

  // Called when user confirms they want to leave
  function handleLeave() {
    setShowModal(false);
    navigate(pendingNav || "/");
  }

  // Called when user wants to stay, closes modal and clears pending nav
  function handleStay() {
    setShowModal(false);
    setPendingNav(null);
  }

  // Queries the backend then passes results to the map page ***
  async function handleSearch() {
    if (!location.trim()) {
      alert("Please enter a location first");
      return;
    }
    try {
      // data fetching: searchStations calls GET /api/stations?suburb=...&services=
      const results = await searchStations(location, selectedServices);

      // Pass results to the map page via React Router Map page reads these with useLocation().state to plot pins without reload
      navigate("/map", {
        state: { location, services: selectedServices, results },
      });
    } catch {
      alert("Search failed — is the backend running?");
    }
  }

  return (
    <div className={styles.stationFinder}>
      {/* Modal only renders when showModal is true */}
      {showModal && <LeaveModal onLeave={handleLeave} onStay={handleStay} />}

      <div className={styles.stationFinderHero}>
        <h1>Find the Z for you!</h1>
      </div>

      <div className={styles.stationFinderBody}>
        {/* locationSet passed down so input can switch colour when filled */}
        <LocationInput
          location={location}
          onChange={setLocation}
          locationSet={locationSet}
        />

        {/* locationSet passed down to enable/disable service buttons */}
        <ServiceSelector
          selected={selectedServices}
          onToggle={handleServiceToggle}
          locationSet={locationSet}
        />

        <p className={styles.privacyNote}>
          By clicking Search, you agree to share your location to find nearby
          fuel stations based on your selected services and fuel type. Your
          location is used only to generate results and is never stored or
          shared.
        </p>

        <div className={styles.searchBtnWrapper}>
          {/* Search button disabled until location has been entered */}
          <button
            className={styles.searchBtn}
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
