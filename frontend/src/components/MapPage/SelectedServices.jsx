import { useState } from "react";

function SelectedServices({selectedFuels}) {
    
    const [selectedServices, setSelectedServices] = useState(['Carwash','ATM']);
    return (
      <>
        <div className="selected-container">
          {selectedFuels.map((fuel)=>
            <div className="selected" key={fuel}>
              {fuel.split(" ")[0]}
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