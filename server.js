const express = require('express');
const connectDB = require('./public/config/db');
const dotenv = require('dotenv');
const app = require('./app');

connectDB();


app.listen(5000, () => {
    console.log('Server is running on port 5000');
});