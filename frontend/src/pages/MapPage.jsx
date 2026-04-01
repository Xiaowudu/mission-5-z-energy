import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import NewMap from "../components/MapPage/NewMap";
import SelectedServices from "../components/MapPage/SelectedServices";
import FilterBar from "../components/MapPage/FilterBar";
import { FUEL_TYPES, SERVICE_TYPES, FUEL_TYPE_MAPPING } from "../components/MapPage/FuelServiceType";

import StationDetail from "../components/MapPage/StationDetail";
import stationList from "../../test/testData";
import './MapPage.css';


const convertToPos = (stations, fuel) => {
  return stations.map(station => ({
    pos: {
      lat: station.location.coordinates[1],
      lng: station.location.coordinates[0]
    },
    price: station.fuelPrices[fuel]
  }));
}

function MapPage() {
  const [selectedFuels, setSelectedFuels]= useState([FUEL_TYPES[0]]);
  const [selectedServices, setSelectedServices] = useState([SERVICE_TYPES[0]]);
  const [stations, setStations] = useState(stationList);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [selectedStation, setSelectedStation] = useState(null);
  const [currentLocation, setCurrentLocation] = useState({lat: -36.85, lng: 174.76});
  const [stationPos, setStationPos] = useState(convertToPos(stations, selectedFuels[0].toLowerCase().split(" ")[0]));
  const [start, setStart] = useState(null);
  const [destination, setDestination] = useState(null);

  const location = useLocation();
  useEffect(() => {
    if (location?.state?.services) {
      const fuels = location.state.services.filter(item =>
        FUEL_TYPES.some(fuel => item.includes(fuel))
      );
      setSelectedFuels(fuels);

      const services = location.state.services.filter(item =>
        SERVICE_TYPES.some(service => item.includes(service))
      );
      setSelectedServices(services);
      if(location.state.results) {
        setStations(location.state.results); // Use passed stations or fallback to test data
        const fuelType = FUEL_TYPE_MAPPING[selectedFuels[0]];
        const stationsPos = convertToPos(location.state.results, fuelType);
        setStationPos(stationsPos);
      }
    }

    if(location.state?.startLocation && location.state.destination) {
      setStart(location.state.startLocation);
      setDestination(location.state.destination);
    }
  }, [location?.state]); // run only when services change


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMarkerClick = (index) => {
    if(isMobile) {
      console.log(index);
      setSelectedStation(index);
    }
  };

  const handleUpdateStations = (newStations) => {
    setStations(newStations);  
    const fuelType = FUEL_TYPE_MAPPING[selectedFuels[0]];
    const stationsPos = convertToPos(newStations, fuelType);
    setStationPos(stationsPos);
  };
  
  return (
    <>   
      <div className='Top'>
        <div className="left">
          <h3 className="title">Your Serch Results</h3>
          <SelectedServices 
            selectedFuels={selectedFuels}
            selectedServices={selectedServices}
          ></SelectedServices>
        </div>
        <div className="right">
          <FilterBar
            selectedFuels={selectedFuels}
            selectedServices={selectedServices}
            setSelectedFuels={setSelectedFuels}
            setSelectedServices={setSelectedServices}
            updateStations={handleUpdateStations}
            location={currentLocation}
          ></FilterBar>
        </div>
      </div>
      <div className="map">
        <div className={`station-panel ${isMobile && selectedStation!==null ? 'open' : ''}`}>
          {!isMobile && stations.map((station,index)=>
            <div className={`station-detail station-item-${index}`}  key = {index}>
              <StationDetail detail={station} />
            </div>
          )}
          {isMobile && selectedStation!== null && (
            <div className="station-detail">
              <StationDetail detail={stations[selectedStation]} isMobile={isMobile} handleClose={setSelectedStation} />
            </div>
          )}
        </div>
        <div className="map-container">  
          <NewMap onClickMarker={handleMarkerClick} stations={stationPos} setLocation={setCurrentLocation} startLocation={start} destination={destination}></NewMap>
        </div>

      </div>
    </>
  );
}

export default MapPage;
