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
};

const stationData2 = {
  "_id": 2,
  "name": "Z Ponsonby",
  "address": "272 Ponsonby Rd, Ponsonby, Auckland",
  "suburb": "Ponsonby",
  "location": {
    "type": "Point",
    "coordinates": [
      174.7472,
      -36.8587
    ]
  },
  "services": [
    "Z91 Unleaded",
    "ZX95 Unleaded Premium",
    "EV Charging",
    "24/7 Pay at Pump",
    "Bathrooms",
    "Pay by Plate"
  ],
  "fuelPrices": {
    "z91": 2.45,
    "zx95": 2.65,
    "diesel": null
  },
  "createdAt": {
    "$date": "2026-03-26T09:07:05.840Z"
  },
  "updatedAt": {
    "$date": "2026-03-26T09:07:05.840Z"
  }
};

const stationList =
  [
    stationData,
    stationData2
  ];

export default stationList;