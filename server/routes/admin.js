const express = require ('express');
const Booking = require('../models/Booking');
const router = express.Router();


router.get('/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings)
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error')
    }
});

module.exports = router;