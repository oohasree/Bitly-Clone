require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const linksRouter = require('./routes/links');


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/links', linksRouter);


app.get('/healthz', (req, res) => {
    res.json({ ok: true, version: '1.0' });
});

app.get('/healthz', async (req, res) => {
    let dbStatus = "unknown";

    try {
        dbStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
    } catch (err) {
        dbStatus = "error";
    }

    res.json({
        ok: true,
        version: "1.0",
        db: dbStatus,
    });
});

// Redirect route (/:code)
const Link = require('./models/Link');
app.get('/:code', async (req, res) => {
    try {
        const code = req.params.code;
        const link = await Link.findOne({ code });
        if (!link) return res.status(404).send('Not found');


        link.clicks += 1;
        link.lastClicked = new Date();
        await link.save();


        return res.redirect(302, link.target);
    } catch (err) {
        console.error(err);
        return res.status(500).send('Server error');
    }
});


const PORT = process.env.PORT || 4000;


mongoose
    .connect(process.env.MONGODB_URI || 'http://localhost:4000')
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log('Server running on', PORT));
    })
    .catch((err) => console.error(err));
