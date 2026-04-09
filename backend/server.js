const express = require("express");
const mongoose = require("mongoose");
require('./config/db');
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});


const productRoutes = require('./routes/ProductRoutes');

app.use('/products', productRoutes);



// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});