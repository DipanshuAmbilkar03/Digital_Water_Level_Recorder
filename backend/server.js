// IMPORTS
require('dotenv').config()

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
// AUTHOR
const author = process.env['AUTHNAME'];

// APP
const app = express();
app.use(cors());
app.use(express.json());

// PORT
const port = 8000;

mongoose.connect("mongodb://127.0.0.1.27017/waterDB");

app.listen(port ,author,() => {
    console.log(`listening to port ${port}. Owned by ${author}`);
})