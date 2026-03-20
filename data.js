const COUNTRIES = [
    { name: "Ukraine", lat: 48.3, lng: 31.2, alliance: "A" },
    { name: "Russia", lat: 61.5, lng: 90.0, alliance: "B" },
    { name: "Belarus", lat: 53.7, lng: 28.0, alliance: "B" },
    { name: "Poland", lat: 51.9, lng: 19.1, alliance: "A" },
    { name: "Israel", lat: 31.0, lng: 34.8, alliance: "C" },
    { name: "Gaza", lat: 31.4, lng: 34.3, alliance: "D" },
    { name: "United States of America", lat: 37.0, lng: -95.7, alliance: "C" },
    { name: "Sudan", lat: 12.8, lng: 30.2, alliance: "E" },
    { name: "RSF", lat: 15.5, lng: 32.5, alliance: "F" },
    { name: "Yemen", lat: 15.5, lng: 48.5, alliance: "D" },
];

const CONFLICTS = [
    { from: "Russia", to: "Ukraine", label: "Russia-Ukraine War" },
    { from: "Israel", to: "Gaza", label: "Gaza War" },
    { from: "Sudan", to: "RSF", label: "Sudan Civil War" },
    { from: "United States of America", to: "Yemen", label: "US-Houthi Strikes" },
];

const ALLIANCE_COLORS = {
    "A": "#3b82f6",  // blue
    "B": "#ef4444",  // red
    "C": "#10b981",  // green
    "D": "#f59e0b",  // amber
    "E": "#8b5cf6",  // purple
    "F": "#ec4899",  // pink
};

const countryByName = {};
for (let i = 0; i < COUNTRIES.length; i++)
    countryByName[COUNTRIES[i].name] = COUNTRIES[i];