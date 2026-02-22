const Link = require('../models/Link');
const { customAlphabet } = require('nanoid');
const validUrl = require('../utils/validateUrl');


const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const nanoid = customAlphabet(alphabet, 6);


exports.createLink = async (req, res) => {
    try {
        const { target, code } = req.body;
        if (!target || !validUrl(target)) return res.status(400).json({ error: 'Invalid URL' });


        let finalCode = code;
        const codeRegex = /^[A-Za-z0-9]{6,8}$/;
        if (finalCode) {
            if (!codeRegex.test(finalCode)) return res.status(400).json({ error: 'Code must be 6-8 alphanumeric characters' });
            const exists = await Link.findOne({ code: finalCode });
            if (exists) return res.status(409).json({ error: 'Code already exists' });
        } else {
            // generate a unique code
            let attempts = 0;
            do {
                finalCode = nanoid();
                attempts++;
                if (attempts > 5) break;
            } while (await Link.findOne({ code: finalCode }));
        }


        const link = await Link.create({ code: finalCode, target });
        return res.status(201).json(link);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
};


exports.listLinks = async (req, res) => {
    try {
        const links = await Link.find().sort({ createdAt: -1 });
        res.json(links);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};


exports.getLink = async (req, res) => {
    try {
        const code = req.params.code;
        const link = await Link.findOne({ code });
        if (!link) return res.status(404).json({ error: 'Not found' });
        res.json(link);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};


exports.deleteLink = async (req, res) => {
    try {
        const code = req.params.code;
        const deleted = await Link.findOneAndDelete({ code });
        if (!deleted) return res.status(404).json({ error: 'Not found' });
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};