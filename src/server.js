require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api", routes);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
