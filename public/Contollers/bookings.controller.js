const BookingModel = require('../models/booking.model');
async function createBooking(req, res) {
    try {
        const { expert, name, email, phone, date, timeSlot, notes } = req.body;
        // Check if the expert is already booked for the given date and time slot
        const existingBooking = await BookingModel.findOne({ expert, date, timeSlot });
        if (existingBooking) {
            return res.status(400).json({ message: 'This time slot is already booked for the selected expert' });
        }
        const booking = new BookingModel({ expert, name, email, phone, date, timeSlot, notes });
        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

async function getBookingsByEmail(req, res) {
    try {
        const email = req.params.email;
        const bookings = await BookingModel.find({ email }).populate('expert');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function checkBooking(req, res) {
    try {
        const { expert, date, timeSlot } = req.query;
        const existingBooking = await BookingModel.findOne({ expert, date, timeSlot });
        if (existingBooking) {
            return res.status(400).json({ message: 'This time slot is already booked for the selected expert' });
        }
        res.json({ message: 'This time slot is available for booking' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = { createBooking, getBookingsByEmail , checkBooking};