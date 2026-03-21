require('dotenv').config();
const express = require('express');
const fs = require('fs');

function processData(req, res) {
    const store = fs.readFileSync('data.json');
    return res.json(JSON.parse(store));
}

function main() {
    const app = express();
    const port = 3000;

    app.use(express.static('.'));

    app.get('/api/conflicts', processData);

    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

main();