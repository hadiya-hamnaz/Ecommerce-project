
require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const router = require("./routes");
const connectDb = require('./db/connectDb');
const errorHandler = require('./middlewares/errorHandler');
const cors = require('cors')

const app = express();


app.use(express.json());

connectDb();

app.use(cors())

app.use(router)

app.use(errorHandler)






app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});