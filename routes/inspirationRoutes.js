const express = require("express");
const {
    getRandomQuote,
    getQuotesByAuthor,
    getQuotesByTag,
} = require("../services/externalAPI");

const router = express.Router();

/**
 * Get a random inspirational quote
 * @route GET /api/inspiration/quote
 * @access Public
 */
router.get("/quote", async (req, res, next) => {
    try {
        const quote = await getRandomQuote();
        res.json({
            success: true,
            data: quote,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * Get quotes by author
 * @route GET /api/inspiration/authors/:author
 * @access Public
 */
router.get("/authors/:author", async (req, res, next) => {
    try {
        const { author } = req.params;
        const quotes = await getQuotesByAuthor(author);
        res.json({
            success: true,
            author,
            count: quotes.length,
            data: quotes,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * Get quotes by tag
 * @route GET /api/inspiration/tags/:tag
 * @access Public
 */
router.get("/tags/:tag", async (req, res, next) => {
    try {
        const { tag } = req.params;
        const quotes = await getQuotesByTag(tag);
        res.json({
            success: true,
            tag,
            count: quotes.length,
            data: quotes,
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
