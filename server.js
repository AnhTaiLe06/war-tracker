require('dotenv').config();
const express = require('express');
const fs = require('fs');

function processData(req, res) {
    const store = fs.readFileSync('data.json');
    return res.json(JSON.parse(store));
}

async function getCoordinates(req, res) {
    const apiKey = process.env.RESTCOUNTRIES_API_KEY;
    if (!apiKey) {
        return res.status(503).json({
            error: 'RESTCOUNTRIES_API_KEY is not configured. Add it to your .env file.'
        });
    }

    const url = new URL(
        `https://api.restcountries.com/countries/v5/names.common/${encodeURIComponent(req.params.name)}`
    );
    url.searchParams.set('response_fields', 'coordinates');

    try {
        const response = await fetch(url, {
            headers: { Authorization: `Bearer ${apiKey}` }
        });
        const payload = await response.json();

        if (!response.ok || payload.errors?.length) {
            const message = payload.errors?.map(error => error.message).join('; ')
                || `REST Countries returned HTTP ${response.status}.`;
            return res.status(502).json({ error: message });
        }

        const coordinates = payload.data?.objects?.[0]?.coordinates;
        if (!Number.isFinite(coordinates?.lat) || !Number.isFinite(coordinates?.lng)) {
            return res.status(404).json({ error: `Coordinates not found for ${req.params.name}.` });
        }

        return res.json(coordinates);
    } catch (error) {
        console.error('Failed to retrieve coordinates from REST Countries:', error);
        return res.status(502).json({ error: 'Unable to reach REST Countries API.' });
    }
}

function main() {
    const app = express();
    const port = 3000;

    app.use(express.static('.'));

    app.get('/api/conflicts', processData);
    app.get('/api/coordinates/:name', getCoordinates);

    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

main();