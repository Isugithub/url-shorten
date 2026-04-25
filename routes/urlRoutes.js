const express = require("express");
const router = express.Router();
const shortid = require("shortid");
const Url = require("../models/Url");

// POST - Create short URL
router.post("/shorten", async (req, res) => {
    const { originalUrl } = req.body;

    try {
        const shortCode = shortid.generate();

        const newUrl = new Url({
            originalUrl,
            shortCode
        });

        await newUrl.save();

        res.json({
            shortUrl: `http://localhost:5000/${shortCode}`
        });

    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

// GET - Redirect
router.get("/:code", async (req, res) => {
    try {
        const url = await Url.findOne({ shortCode: req.params.code });

        if (url) {
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json("URL not found");
        }
    } catch (error) {
        res.status(500).json("Server error");
    }
});

module.exports = router;