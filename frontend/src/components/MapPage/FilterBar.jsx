import { useState } from "react";
import { FilterButtonMultiSelectPopup,FilterButtonSingleSelectPopup } from "./Dropdown";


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