// import Express library and activate it

import express from "express";
import fetch from "node-fetch";
import process from "process";
const app = express();


// Serve static files from /public folder (useful when running Node locally, optional on Vercel).
app.use(express.static('public'))
// Define index.html as the root explicitly (useful on Vercel, optional when running Node locally).
app.get('/', (req, res) => { res.redirect('/index.html') })




// NFL Odds API proxy route
app.get('/odds', async (req, res) => {
    try {
        const apiKey = process.env.ODDS_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'API key not set in environment variables.' });
        }
        const oddsUrl = `https://api.the-odds-api.com/v4/sports/americanfootball_nfl/odds?regions=us&apiKey=${apiKey}&markets=h2h,spreads,totals`;
        const response = await fetch(oddsUrl);
        if (!response.ok) {
            // Only read the body once as text for error logging
            const errorText = await response.text();
            console.error('Odds API error:', response.status, errorText);
            return res.status(500).json({ error: 'Failed to fetch odds from Odds API', status: response.status, body: errorText });
        }
        // Only read the body once as JSON for success
        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error('Server error:', err);
        res.status(500).json({ error: 'Error fetching odds', details: err.message });
    }
});



const port = 3000
// app.listen(...): starts the web server and prints a message when it's ready.
// You can then open the URL in your browser to use the app locally.
app.listen(port, () => {
    console.log(`Express is live at http://localhost:${port}`)
})
