import { useState } from "react";
import { FUEL_TYPES, SERVICE_TYPES } from "./FuelServiceType";
import dropdown from "../../assets/dropdown.png"
import { useEffect } from "react";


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

const FilterBar=({selectedFuels, selectedServices, setSelectedFuels, setSelectedServices}) => {
  const [openPopup, setOpenPopup] = useState(null);
  const [fuel, setFuel] = useState([]);
  const [service, setService] = useState([]);
  const [sort, setSort] = useState('Closest');

  useEffect(()=>{
    setFuel(selectedFuels);
  }, [selectedFuels]);

  useEffect(()=>{
    setService(selectedServices);
  }, [selectedServices]); 
  
  const setFuels =(fuels)=>{
    setFuel(fuels);
    setSelectedFuels(fuels);
  }
  const setServices =(services)=>{
    setService(services);
    setSelectedServices(services);
  }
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
          setSelected={setSort}
        />
      </div>
    </>
  )
}

export default FilterBar;