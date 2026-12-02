# PROJECT: WAR TRACKER

## Description:
I deployed this project on Render, so we can access it by this URL:
https://war-tracker.onrender.com

War Tracker is an interactive web application that visualizes ongoing global conflicts on both a 2D map and a 3D globe. It uses graph coloring theory to automatically assign alliance colors — countries in conflict are guaranteed different colors, while countries that share no direct conflicts may share a color, implying potential alignment. Built with Leaflet.js, Globe.gl, and Node.js.

## How It Works

The core idea comes from **graph theory**. Each country involved in a conflict is treated as a node, and each war between two countries is an edge connecting them. I then apply a **greedy graph coloring algorithm** to assign colors — guaranteeing that no two countries directly at war share the same color. Countries with no direct conflict may share a color, which visually implies a potential alliance.

Once colors are assigned, the server fetches country coordinates from REST Countries API v5, and the app loads GeoJSON border data to color entire country shapes rather than just dots. The API key is kept on the server in an environment variable. Non-state actors (like Gaza, RSF, Al-Shabaab) use hardcoded coordinates since they don't appear in standard country databases.

The colored data is then passed to Leaflet.js for the 2D map and Globe.gl for the 3D globe, both reading from the same data source.

## Running Locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `RESTCOUNTRIES_API_KEY` to an API key from [REST Countries](https://restcountries.com/sign-up).
3. Start the server with `npm start`, then open `http://localhost:3000`.

For a Render deployment, set `RESTCOUNTRIES_API_KEY` in the service's Environment settings as well.

## Challenges

**Learning JavaScript syntax** — I had to adapt to JS-specific patterns like async/await, callbacks, 
and arrow functions. The concepts were familiar but the syntax took time.

**Reading library documentation** — Learning Leaflet.js and Globe.gl 
required careful reading of their docs and experimentation. Small things 
like property names (`polygonAltitude` vs `polygonsAltitude`) caused 
silent bugs that were hard to track down.

**Backend setup** — I built a Node.js/Express server even though the 
project could work without one, specifically to learn proper API key 
security and full-stack architecture.

**Data sourcing** — I originally planned to use the ACLED conflict API 
for live data but hit authentication barriers. So, I decided to use the static data and used RestCountries API for coordinates.

## Tech Stack

**Frontend**
- HTML, CSS, JavaScript
- Leaflet.js — 2D interactive map with GeoJSON country shading
- Globe.gl — 3D interactive globe with animated conflict arcs

**Backend**
- Node.js + Express — serves conflict data and proxies REST Countries requests without exposing the API key

**Data**
- RestCountries API — fetches country coordinates automatically
- GeoJSON — country border shapes for coloring
- Custom `data.json` — curated list of ongoing conflicts

## AI
- I used AI to polish this README. 
- In this project, I used AI to read the library and provided me what function I should use. It guided me to build the AI and the server for the website. I also used it to generate the data.json content and some coordinates for countries. It guided me for many different parts of my project.