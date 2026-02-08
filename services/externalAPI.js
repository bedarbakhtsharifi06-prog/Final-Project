// External API Integration: Random Quote API (free, no authentication required)
const https = require("https");

/**
 * Fetches a random inspirational quote from the quotable API
 * @returns {Promise<Object>} Quote object with text and author
 */
exports.getRandomQuote = () => {
    return new Promise((resolve, reject) => {
        https
            .get("https://api.quotable.io/random", (res) => {
                let data = "";

                res.on("data", (chunk) => {
                    data += chunk;
                });

                res.on("end", () => {
                    try {
                        const quote = JSON.parse(data);
                        resolve({
                            text: quote.content,
                            author: quote.author,
                            tags: quote.tags,
                        });
                    } catch (error) {
                        reject(error);
                    }
                });
            })
            .on("error", (error) => {
                reject(error);
            });
    });
};

/**
 * Fetches quotes by a specific author
 * @param {string} author - Author name to search for
 * @returns {Promise<Array>} Array of quotes from the author
 */
exports.getQuotesByAuthor = (author) => {
    return new Promise((resolve, reject) => {
        https
            .get(`https://api.quotable.io/quotes?author=${encodeURIComponent(author)}`, (res) => {
                let data = "";

                res.on("data", (chunk) => {
                    data += chunk;
                });

                res.on("end", () => {
                    try {
                        const response = JSON.parse(data);
                        resolve(response.results || []);
                    } catch (error) {
                        reject(error);
                    }
                });
            })
            .on("error", (error) => {
                reject(error);
            });
    });
};

/**
 * Fetches quotes by a specific tag
 * @param {string} tag - Tag to search for (e.g., 'friendship', 'success')
 * @returns {Promise<Array>} Array of quotes with the tag
 */
exports.getQuotesByTag = (tag) => {
    return new Promise((resolve, reject) => {
        https
            .get(`https://api.quotable.io/quotes?tags=${encodeURIComponent(tag)}`, (res) => {
                let data = "";

                res.on("data", (chunk) => {
                    data += chunk;
                });

                res.on("end", () => {
                    try {
                        const response = JSON.parse(data);
                        resolve(response.results || []);
                    } catch (error) {
                        reject(error);
                    }
                });
            })
            .on("error", (error) => {
                reject(error);
            });
    });
};
