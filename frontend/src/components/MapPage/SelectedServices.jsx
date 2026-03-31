import { useState } from "react";

function SelectedServices({selectedFuels, selectedServices}) {
    return (
      <>
        <div className="selected-container">
          {selectedFuels.map((fuel)=>
            <div className="selected" key={fuel}>
              {fuel}
            </div>
          )}
          {selectedServices.map((service)=>
            <div className="selected" key={service}>
              {service}
            </div>
          )}
         </div>
      </>
    )
}

export default SelectedServices;