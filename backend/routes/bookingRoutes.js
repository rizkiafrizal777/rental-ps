const express = require('express');
const router = express.Router();
const { getBookings, createBooking, updateBookingStatus, deleteBooking } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

// Protected routes (require login)
router.get('/', protect, getBookings);
router.post('/', protect, createBooking);

// Admin only routes
router.put('/:id', protect, admin, updateBookingStatus);
router.delete('/:id', protect, admin, deleteBooking);

module.exports = router;
