const LocationInput = ({ location, onChange }) => {
  return (
    <div>
      <input
        type="text"
        value={location}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your location"
      />
    </div>
  );
};

export default LocationInput;
