const manualCoordinates = {
  "Gaza":               { lat: 31.4,  lng: 34.3  },
  "RSF":                { lat: 15.5,  lng: 32.5  },
  "Al-Shabaab":         { lat: 2.0,   lng: 45.3  },
  "M23":                { lat: -1.5,  lng: 29.0  },
  "JNIM":               { lat: 17.0,  lng: -1.0  },
  "ISIL-K":             { lat: 34.5,  lng: 69.1  },
  "Yemen":              { lat: 15.5,  lng: 48.5  },
  "Myanmar Resistance": { lat: 19.0,  lng: 96.5  },

  // API has wrong [lat,lng]
  "Iran":               { lat: 32.4,  lng: 53.6  },
  "India":              { lat: 20.5,  lng: 78.9  },
  "Israel": { lat: 31.0, lng: 35.0 },
  "United States of America": { lat: 39.8, lng: -98.6 },
  "DRC": { lat: -2.9, lng: 23.7 },
};

const COLORS = [
  "#3b82f6",  
  "#ef4444",  
  "#10b981",  
  "#f59e0b",  
  "#8b5cf6",  
  "#ec4899",  
  "#06b6d4",  
  "#84cc16",  
  "#f97316",  
  "#14b8a6",  
  "#a855f7",  
  "#eab308",  
  "#6366f1",  
  "#d946ef",  
  "#0ea5e9",  
  "#78716c", 
];

async function getCoordinates(countryName)
{
    if(manualCoordinates[countryName] != null)
        return manualCoordinates[countryName];

    const response = await fetch(`/api/coordinates/${encodeURIComponent(countryName)}`);
    const data = await response.json();

    if (!response.ok)
        throw new Error(data.error || `Unable to load coordinates for ${countryName}.`);

    return data;
}