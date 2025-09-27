const express = require("express");
const cors = require("cors");
const path = require("path")
const bodyParser = require("body-parser");
const connectDB = require("./database/connection");

const app = express();

// Connect database 
connectDB();

// Middleware
app.use(cors());

app.use(bodyParser.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/hotels', require('./routes/HotelRoute'));
app.use('/api/booking', require('./routes/BookingRoute'));
app.use('/api/admin', require('./routes/admin.js'));



// Port
const PORT = 8000;

// Connected to port message
app.listen(PORT, () => console.log(`server running on port ${PORT}!`));