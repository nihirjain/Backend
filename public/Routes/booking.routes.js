
const express = require('express');
const BookingModel = require('../models/booking.model');
const bookingRouter = express.Router();
const { createBooking, getBookingsByEmail, checkBooking } = require('../Contollers/bookings.controller');
// Book a particular expert at given date and time slot if alrready not booked by someone else

bookingRouter.post('/', createBooking);

bookingRouter.get('/', async (req, res) => {
    try {
        const bookings = await BookingModel.find();
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// we have to find out that for a particular expert at a given date and time slot, is there any booking already exists or not. If it exists then we will not allow to book that slot and will return an error message. If it does not exist then we will return you can book that slot.

bookingRouter.get('/check', checkBooking);

bookingRouter.get('/:email', getBookingsByEmail);

module.exports = bookingRouter;