const router = require("./routes/proveedorRoutes.js")
const express = require("express");

const app = express();
app.use(express.json());
app.use("/proveedores", router);

module.exports = app;