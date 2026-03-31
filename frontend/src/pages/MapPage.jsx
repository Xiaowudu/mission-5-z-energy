import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import NewMap from "../components/MapPage/NewMap";
import SelectedServices from "../components/MapPage/SelectedServices";
import FilterBar from "../components/MapPage/FilterBar";
import StationDetail from "../components/MapPage/StationDetail";
import stationList from "../../test/testData";
import './MapPage.css';

const stationsPos = [
  {
    pos: {lat: -36.8495895, lng: 174.774894},
    price: 1.99
  },
  {
    pos: {lat: -36.8685, lng: 174.7762},
    price: 2.55
  },
];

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
  const location = useLocation();
  console.log(location);
  
  const [selectedFuels, setSelectedFuels]= useState(['Z91']);
  const [stations, setStations] = useState(stationList);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [selectedStation, setSelectedStation] = useState(null);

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
  
  const stationsPos = convertToPos(stations, selectedFuels[0].toLowerCase().replace(/\s/g, ''));

  return (
    <>   
      <div className='Top'>
        <div className="left">
          <h3 className="title">Your Serch Results</h3>
          <SelectedServices 
            selectedFuels={selectedFuels}
          ></SelectedServices>
        </div>
        <div className="right">
          <FilterBar
            setSelectedFuels={setSelectedFuels}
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
          <NewMap onClickMarker={handleMarkerClick} stations={stationsPos}></NewMap>
        </div>

      </div>
    </>
  );
}

export default MapPage;
