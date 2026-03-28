import { useState } from "react";
import dropdown from "../../assets/dropdown.png"


const FilterButtonMultiSelectPopup = ({ label, options, open, setOpen, selected, setSelected }) => {
  const isOpen = open === label;
  const toggleOption = (option) => {
    if (selected.includes(option)) {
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

const FilterBar=({setSelectedFuels}) => {
  const [openPopup, setOpenPopup] = useState(null);
  const [fuel, setFuel] = useState(['Z91 Unleaded']);
  const [services, setServices] = useState([]);
  const [sort, setSort] = useState('Closest');

  const setFuels =(fuels)=>{
    setFuel(fuels);
    setSelectedFuels(fuels);
  }
  return (
    <>
      <div className="filter-bar">
        <FilterButtonMultiSelectPopup 
          label="Fuel"
          options={['Z91 Unleaded', 'ZX95 Premium', 'Diesel']}
          open={openPopup}
          setOpen={setOpenPopup}
          selected={fuel}
          setSelected={setFuels}
        />

        <FilterButtonMultiSelectPopup 
          label="Services"
          options={['Carwash', 'ATM', 'Shop']}
          open={openPopup}
          setOpen={setOpenPopup}
          selected={services}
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