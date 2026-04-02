import { useState } from "react";
import { FUEL_TYPES, SERVICE_TYPES } from "./FuelServiceType";
import { FilterButtonMultiSelectPopup, FilterButtonSingleSelectPopup } from "./Dropdown";
import { useEffect } from "react";
import { searchStationsWithSort } from "../../api/Sort";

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