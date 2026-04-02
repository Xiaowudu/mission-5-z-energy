import z91 from "../../assets/services/91.png";
import zx95 from "../../assets/services/95.png";
import payatpump from "../../assets/services/247pay.png";
import airpump from "../../assets/services/airpump.png";
import atm from "../../assets/services/atm.png";
import bathrooms from "../../assets/services/bathroom.png";
import carwash from "../../assets/services/carwash.png";
import coffee from "../../assets/services/coffeeandfood.png";
import zdiesel from "../../assets/services/diesel.png";
import ev from "../../assets/services/ev.png";
import longhoses from "../../assets/services/hose.png";
import lpg from "../../assets/services/lpg.png";
import paybyplate from "../../assets/services/paybyplate.png";
import trailerhire from "../../assets/services/trailer.png";
import truckstop from "../../assets/services/truckstop.png";
import styles from "../../pages/StationFinderPage.module.css";

// id exactly matches the service strings in stationData.js so the backend $all filter works correctly
// fuelClass applies fuel-specific colours from CSS Modules
const SERVICES = [
  {
    id: "Z91 Unleaded",
    label: "Z91 Unleaded",
    img: z91,
    fuelClass: styles.fuel91,
  },
  {
    id: "ZX95 Unleaded Premium",
    label: "ZX95 Premium",
    img: zx95,
    fuelClass: styles.fuel95,
  },
  {
    id: "Z Diesel",
    label: "Z Diesel",
    img: zdiesel,
    fuelClass: styles.fuelDiesel,
  },
  { id: "Pay by Plate", label: "Pay by Plate", img: paybyplate },
  { id: "24/7 Pay at Pump", label: "24/7 Pay at Pump", img: payatpump },
  { id: "EV Charging", label: "EV Charging", img: ev },
  { id: "Bathrooms", label: "Bathrooms", img: bathrooms },
  { id: "Z Coffee & Food", label: "Z Coffee & Food", img: coffee },
  { id: "ATM", label: "ATM", img: atm },
  { id: "Carwash", label: "Carwash", img: carwash },
  { id: "Air Pump", label: "Air Pump", img: airpump },
  { id: "Super Long Hoses", label: "Super Long Hoses", img: longhoses },
  { id: "LPG SWAP'n'GO", label: "LPG SWAP'n'GO", img: lpg },
  { id: "Trailer Hire", label: "Trailer Hire", img: trailerhire },
  { id: "Truck Stop", label: "Truck Stop", img: truckstop },
];

// Props:
// selected    — array of currently selected service ids
// onToggle    — function to add/remove a service from the selected array
// locationSet — disables all buttons until location is entered
export default function ServiceSelector({ selected, onToggle, locationSet }) {
  return (
    <div className={styles.serviceSelector}>
      <h2>2. What do you need?</h2>
      <p>You may select multiple options</p>

      <div className={styles.serviceGrid}>
        {SERVICES.map((service) => {
          const isSelected = selected.includes(service.id);

          // All buttons disabled until location is entered
          const isDisabled = !locationSet;

          // Dynamically builds className based on current button state ***
          // filter(Boolean) removes empty strings before joining
          const classes = [
            styles.serviceBtn,
            service.fuelClass || "",
            isSelected && !isDisabled ? styles.selected : "",
            isDisabled ? styles.disabled : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={service.id}
              className={classes}
              // Blocks click ability when disabled
              onClick={() => !isDisabled && onToggle(service.id)}
              title={
                isDisabled ? "Please enter a location first" : service.label
              }
            >
              <div className={styles.serviceIconWrapper}>
                <img
                  src={service.img}
                  alt={service.label}
                  className={styles.serviceIconImg}
                />
              </div>
              <span className={styles.serviceLabel}>{service.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
