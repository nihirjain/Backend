const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const app = express();

// Middleware
dotenv.config();
app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
    res.send("API is running ");
});
app.use('/api/experts', require('./public/Routes/expert.routes'));
app.use('/api/bookings', require('./public/Routes/booking.routes'));

module.exports = app;