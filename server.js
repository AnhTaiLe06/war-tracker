require('dotenv').config();
const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('.'));

// const ACLED_KEY = process.env.ACLED_KEY;
// const EMAIL_KEY = process.env.EMAIL_KEY;
// const CLAUDE_KEY = process.env.CLAUDE_KEY;

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});