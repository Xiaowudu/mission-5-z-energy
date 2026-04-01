import { useState } from "react";
import { FUEL_TYPES, SERVICE_TYPES } from "./FuelServiceType";
import dropdown from "../../assets/dropdown.png"
import { useEffect } from "react";
import { searchStationsWithSort } from "../../api/Sort";

const FilterButtonMultiSelectPopup = ({ label, options, open, setOpen, selected, setSelected }) => {
  const isOpen = open === label;
  const toggleOption = (option) => {
    if (selected.includes(option)) {
      if (selected.length === 1) {
      return; // do nothing
      }
      setSelected(selected.filter(item => item !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  return (
    <div className="filter-wrapper">
      <button className="filter-btn" onClick={() => setOpen(isOpen ? null : label)}>
        {label}
        <img className="icon" src={dropdown}></img>
      </button>

      {isOpen && (
      <div className="dropdown">
        <div className="dropdown-header">
          <span>{label}</span>
          <span className="close" onClick={() => setOpen(null)}>✕</span>
        </div>

        {options.map(option => (
              <div
                key={option}
                 className={`option ${selected.includes(option) ? 'active' : ''}`}
                 onClick={() => toggleOption(option)}
              >
                {option}
              </div>
        ))}
      </div>
      )}
    </div>
  );
};

const FilterButtonSingleSelectPopup = ({ label, options, open, setOpen, selected, setSelected }) => {
  const isOpen = open === label;
  return (
    <div className="filter-wrapper">
      <button className="filter-btn" onClick={() => setOpen(isOpen ? null : label)}>
        {label}
        <img className="icon" src={dropdown}></img>
      </button>

      {isOpen && (
      <div className="dropdown">
        <div className="dropdown-header">
          <span>{label}</span>
          <span className="close" onClick={() => setOpen(null)}>✕</span>
        </div>

        {options.map(option => (
              <div
                key={option}
                 className={`option ${selected === option ? 'active' : ''}`}
                 onClick={() => setSelected(option)}
              >
                {option}
              </div>
        ))}
      </div>
      )}
    </div>
  );
};

const SORT_MAPPING = {
  "Lowest Price": "price",
  "Best Reviews": "reviews",
  "Closest": "distance",
};

const FilterBar=({selectedFuels, selectedServices, setSelectedFuels, setSelectedServices, updateStations, location}) => {
  const [openPopup, setOpenPopup] = useState(null);
  const [fuel, setFuel] = useState([]);
  const [service, setService] = useState([]);
  const [sort, setSort] = useState();
  const [initialized, setInitialized] = useState(false);

  useEffect(()=>{
    setFuel(selectedFuels);
  }, [selectedFuels]);

  useEffect(()=>{
    setService(selectedServices);
  }, [selectedServices]); 
  
  const setFuels =(fuels)=>{
    setFuel(fuels);
    setSelectedFuels(fuels);
    setInitialized(true);
  }
  const setServices =(services)=>{
    setService(services);
    setSelectedServices(services);
    setInitialized(true);
  }

  const setSortOption = (sortOption) => {
    setSort(sortOption);
    setInitialized(true);
  }

  useEffect(() => {
    if (!initialized) return;

    const updateSearch= async () => {
      try {
        const allServices = [...fuel, ...service];
        console.log(sort);
        const stations = await searchStationsWithSort(location, allServices, SORT_MAPPING[sort]);
        updateStations(stations);
      } catch (err) {
        console.error("Search failed:", err);
        alert("Failed to fetch sorted stations. Please try again.");
      }
    }

    updateSearch();
  }, [sort, fuel, service]);

  return (
    <>
      <div className="filter-bar">
        <FilterButtonMultiSelectPopup 
          label="Fuel"
          options={FUEL_TYPES}
          open={openPopup}
          setOpen={setOpenPopup}
          selected={fuel}
          setSelected={setFuels}
        />

        <FilterButtonMultiSelectPopup 
          label="Services"
          options={SERVICE_TYPES}
          open={openPopup}
          setOpen={setOpenPopup}
          selected={service}
          setSelected={setServices}
        />

        <FilterButtonSingleSelectPopup
          label="Sort by"
          options={['Lowest Price', 'Best Reviews', 'Closest']}
          open={openPopup}
          setOpen={setOpenPopup}
          selected={sort}
          setSelected={setSortOption}
        />
      </div>
    </>
  )
}

export default FilterBar;