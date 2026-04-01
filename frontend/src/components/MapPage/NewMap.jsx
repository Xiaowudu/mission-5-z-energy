import {APIProvider, Map} from '@vis.gl/react-google-maps';
import { useState,useEffect } from 'react';
import { ColorMarker, LocationTracker } from './CustomMarker';

import greenMarker from "../../assets/Green Marker.png";
import yellowMarker from "../../assets/Yellow Marker.png";
import redMarker from "../../assets/Red Marker.png";

function NewMap({onClickMarker, stations, setLocation}) {
  const stationPos = {lat: -36.8495895, lng: 174.774894}
  const [currentLocation, setCurrentLocation] = useState({lat: -36.85, lng: 174.76});
  const markerColors = [greenMarker, yellowMarker, redMarker];

  useEffect(() => {
      // Use the browser's Geolocation API to get the current position
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setCurrentLocation({ lat: latitude, lng: longitude });
            setLocation({ lat: latitude, lng: longitude });
          },
          (error) => {
            console.error("Error getting current position:", error);
            // Handle error (e.g., user denied permission, location unavailable)
            alert(`Location error: ${error.message}`);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 } // Options for better accuracy
        );
      } else {
        console.error("Geolocation is not supported by this browser.");
        alert("Geolocation is not supported by this browser.");
      }
    }, []); // Empty dependency array means this runs once on component mount

  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <Map
        defaultCenter={currentLocation} 
        defaultZoom={12} 
        mapId="Z_ENERGY_MAP"
        streetViewControl={false}
        fullscreenControl={false}
        mapTypeControl={false}
        // clickableIcons={false}
        style={{ width: '100%', height: '100%' }}>

        {currentLocation?(<LocationTracker position={currentLocation}/>):
        <p>Loading map and fetching location...</p>}

        {stations.map((station,index)=>
          <ColorMarker 
            position={station.pos} 
            price={station.price} 
            onClick={()=>onClickMarker(index)} 
            marker={markerColors[index]}
            key ={index} >
          </ColorMarker>
        )}
        
      </Map>
    </APIProvider>
  );
}

export default NewMap;