import {AdvancedMarker, useMap} from '@vis.gl/react-google-maps'
import { useState, useEffect } from 'react';
import tracker from "../../assets/Location tracker.png"

const LocationTracker = ({ position}) => {
  return (
    <AdvancedMarker position={position}>
      <img src={tracker} alt="custom marker" 
      style={{ width: '45px', height: '45px', transform: 'translate(0, 50%)'}} />
    </AdvancedMarker>
    
  );
};

const StationMarker = ({position, price, iconUrl, onClick}) => {
  if (!position) return null;

  return (
    <AdvancedMarker position={position} onClick={onClick}>
      <img src={iconUrl} alt="custom marker" 
      style={{ width: '60px', height: '86px', transform: 'translate(0, 20%)', cursor:'pointer'}} />
      <span 
        style={{
            position: 'absolute',
            top: '55%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'black',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
      >${price}</span>
    </AdvancedMarker>
    
  );
}

const ColorMarker = ({position, price, marker, onClick}) => {
  return (
    <StationMarker position={position} price={price} iconUrl={marker} onClick={onClick}></StationMarker>
  )
}

export {LocationTracker, ColorMarker}