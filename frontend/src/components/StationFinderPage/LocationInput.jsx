import { useState, useEffect } from "react";
import { fetchSuburbs } from "../../api/stations";
import locationIcon from "../../assets/services/location-btn.png";
import styles from "../../pages/StationFinderPage.module.css";

// locationSet prop controls the input colour and is passed from StationFinderPage
export default function LocationInput({ location, onChange, locationSet }) {
  // Suburbs fetched from the database to populate the dropdown
  const [suburbs, setSuburbs] = useState([]);
  // Controls whether the dropdown is visible
  const [showDropdown, setShowDropdown] = useState(false);

  // Fetch suburbs from backend once on mount
  // Empty [] means this only runs once when the component first loads ***
  useEffect(() => {
    fetchSuburbs()
      .then((data) => setSuburbs(data))
      .catch(() => console.error("Could not load suburbs"));
  }, []);

  // Filter suburbs based on what the user has typed
  // startsWith means "New" shows "Newmarket"
  // slice(0,6) limits to 6 results so the dropdown doesn't get too long
  const suggestions =
    location.trim().length > 0
      ? suburbs
          .filter((s) => s.toLowerCase().startsWith(location.toLowerCase()))
          .slice(0, 6)
      : [];

  function handleChange(e) {
    onChange(e.target.value);
    setShowDropdown(true);
  }

  // Fills the input with the selected suburb and closes the dropdown
  function handleSelect(suburb) {
    onChange(suburb);
    setShowDropdown(false);
  }

  // 150ms delay without it the dropdown closes before the click on a suggestion can register. addition to address mobile compatibility ***
  function handleBlur() {
    setTimeout(() => setShowDropdown(false), 150);
  }

  // Uses the browser's built-in Geolocation API to get coordinates ***
  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onChange(`${latitude}, ${longitude}`);
        setShowDropdown(false);
      },
      () => alert("Could not get your location. Please type it manually."),
    );
  }

  return (
    <div className={styles.locationInput}>
      <h2>1. Where's your next stop?</h2>
      <p>
        Enter your location to find Z stations and services along your route
      </p>

      <div className={styles.inputRow}>
        {/* input-wrapper is position: relative so dropdown sits below it */}
        <div className={styles.inputWrapper}>
          {/* Switches between white and navy based on whether location is set */}
          <input
            type="text"
            value={location}
            onChange={handleChange}
            onFocus={() => setShowDropdown(true)}
            onBlur={handleBlur}
            placeholder="Enter suburb or city"
            className={locationSet ? styles.inputFilled : styles.inputEmpty}
          />

          {/* Dropdown only renders when open and there are matching suggestions */}
          {showDropdown && suggestions.length > 0 && (
            <ul className={styles.locationDropdown}>
              {suggestions.map((suburb) => (
                <li
                  key={suburb}
                  onMouseDown={() => handleSelect(suburb)}
                  className={styles.dropdownItem}
                >
                  {suburb}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Circular button with Figma-exported icon */}
        <button onClick={handleUseMyLocation} className={styles.locationBtn}>
          <img
            src={locationIcon}
            alt="Use my location"
            className={styles.locationIcon}
          />
        </button>
        <span>or use my location</span>
      </div>
    </div>
  );
}
