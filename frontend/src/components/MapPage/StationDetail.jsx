import { useState } from "react";
import { FilterButtonSingleSelectPopup } from "./Dropdown";
import "./StationDetail.css";
import carIcon from "../../assets/Car icon.png";
import dirIcon from "../../assets/dir icon.png";
import zStation from "../../assets/z-station.jpg";

const stationData = {
        "location": {
            "type": "Point",
            "coordinates": [
                174.7762,
                -36.8685
            ]
        },
        "fuelPrices": {
            "z91": 2.55,
            "zx95": 2.95,
            "diesel": null
        },
        "_id": 1,
        "name": "Z Newmarket",
        "address": "9 Broadway, Newmarket, Auckland",
        "suburb": "Newmarket",
        "services": [
            "Z91 Unleaded",
            "ZX95 Unleaded Premium",
            "Carwash",
            "ATM",
            "Z Coffee & Food",
            "Bathrooms",
            "24/7 Pay at Pump",
            "Pay by Plate"
        ],
        "createdAt": "2026-03-26T09:07:05.840Z",
        "updatedAt": "2026-03-26T09:07:05.840Z"
}

const Services = [
  "Carwash",
  "ATM",
  "Pay by Plate",
  "Z Coffee & Food",
  "Bathrooms",
  "Air Pump",
  "24/7 Pay at Pump",
  "Super Long Hoses",
  "LPG SWAP'n'GO",
  "Trailer Hire",
  "Truck Stop",
  "EV Charging"
];

const Fuels = [
  "z91",
  "zx95",
  "diesel"
]

const labelToValue = {
  "Z91 Unleaded": "z91",
  "ZX95 Premium": "zx95",
  "Diesel": "diesel",
};

const valueToLabel = {
  z91: "Z91 Unleaded",
  zx95: "ZX95 Premium",
  diesel: "Diesel",
};

const StationDetail = ({detail, isMobile, handleClose})=>{
  const station = detail || stationData;
  
  const mobileFuelOptions = Fuels
    .filter(fuel => station.fuelPrices[fuel])
    .map(fuel => valueToLabel[fuel]);

  const [openPopup, setOpenPopup] = useState(null);
  const [fuel, setFuel] = useState(mobileFuelOptions[0]);

  const [fuelCode, setFuelCode] = useState(labelToValue[mobileFuelOptions[0]]);

  const handleFuelSelect = (label)=>{
    setFuel(label);
    setFuelCode(labelToValue[label]);
    setOpenPopup(null);
  }

  const handleOpenGoogleMaps = ()=>{
    const [lng, lat] = station.location.coordinates;
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    window.open(url, "_blank");
  }

  return(
    <div className="station-container"> 
      {isMobile&&(      
        <div className="img-wrapper">
          <img src={zStation} className="station-img" />
        </div>
      )}
      <div className="station-details">
        <div className="station-name">{station.name}</div>
        <div className="station-address">{station.address}</div>
        <div className="travel-container"> 
          <img src = {carIcon} className="car-icon"></img>
          <div className="travel-info">
            <div className="travel-time">Travel Time: {} minutes</div>
            <div className="travel-distance">{} away</div>
          </div>        
        </div>

        <div className="middle-actions">
          <button className="direction" onClick={handleOpenGoogleMaps}>
            <div>Get Directions</div>
            <img src= {dirIcon} className="dir-icon" ></img>
          </button>
          
          {isMobile?(
            <div className="fuel-container">
              <FilterButtonSingleSelectPopup
                label="Fuel"
                options={mobileFuelOptions}
                open={openPopup}
                setOpen={setOpenPopup}
                selected={fuel}
                setSelected={handleFuelSelect}
              />
              <div className={`fuel ${fuelCode}`}>
                  <div className ={`fuel-icon-${fuelCode}`}></div>
                  <div> ${station.fuelPrices[fuelCode]}/L</div>
                </div>
            </div>
          ):(
            <div className="fuels">
            {Fuels.map((fuel, i)=>{
              const price = station.fuelPrices[fuel];
              return (price && (
                <div key={i} className={`fuel ${fuel}`}>
                  <div className ={`fuel-icon-${fuel}`}></div>
                  <div> ${price}/L</div>
                </div>))
            })}
          </div>
          )}
          
        </div>

        <div className="station-services">
          <div className="services-title">Services</div>
          <div className="services-container">
            {Services.map((service,i)=>{
              const isAvailable = station.services.includes(service);
              return <div key={i} className={`service-label ${isAvailable?"has-service":"no-service"}`}>{service}</div>
            })}
          </div>
        </div>

        {isMobile && (
          <button className='station-detail-close' onClick={() => handleClose(null)}>✕</button>
         )}
      </div>

    
    </div>
  )
}

export default StationDetail;