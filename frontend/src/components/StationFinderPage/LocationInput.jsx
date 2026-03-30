import { useState, useEffect } from "react";
import { fetchSuburbs } from "../../api/stations";
import locationIcon from "../../assets/services/location-btn.png";

export default function LocationInput({ location, onChange, locationSet }) {
  const [suburbs, setSuburbs] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    fetchSuburbs()
      .then((data) => setSuburbs(data))
      .catch(() => console.error("Could not load suburbs"));
  }, []);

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

  function handleSelect(suburb) {
    onChange(suburb);
    setShowDropdown(false);
  }

  function handleBlur() {
    setTimeout(() => setShowDropdown(false), 150);
  }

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
    <div className="location-input">
      <h2>1. Where's your next stop?*</h2>
      <p>
        Enter your location to find Z stations and services along your route
      </p>

      <div className="input-row">
        <div className="input-wrapper">
          <input
            type="text"
            value={location}
            onChange={handleChange}
            onFocus={() => setShowDropdown(true)}
            onBlur={handleBlur}
            placeholder="Enter suburb or city"
            className={locationSet ? "input-filled" : "input-empty"}
          />

          {showDropdown && suggestions.length > 0 && (
            <ul className="location-dropdown">
              {suggestions.map((suburb) => (
                <li
                  key={suburb}
                  onMouseDown={() => handleSelect(suburb)}
                  className="dropdown-item"
                >
                  {suburb}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button onClick={handleUseMyLocation} className="location-btn">
          <img
            src={locationIcon}
            alt="Use my location"
            className="location-icon"
          />
        </button>
        <span>or use my location</span>
      </div>
    </div>
  );
}
