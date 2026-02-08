const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const inspirationRoutes = require("./routes/inspirationRoutes");
const errorHandler = require("./middleware/errorMiddleware");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "client")));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/inspiration", inspirationRoutes);

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "pages", "index.html"));
});

// Serve index.html for /index.html path
app.get("/index.html", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "pages", "index.html"));
});

// Route for pages
app.get("/pages/:page", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "pages", req.params.page + ".html"));
});

// Catch HTML file requests and serve from pages directory
app.get("/:page.html", (req, res) => {
  // Check if it's a page file
  const filePath = path.join(__dirname, "client", "pages", req.params.page + ".html");
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).send("Page not found");
    }
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(` Open your browser: http://localhost:${PORT}/`);
});