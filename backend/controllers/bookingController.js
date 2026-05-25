const Booking = require('../models/bookingModel');

const getBookings = async (req, res) => {
  try {
    let bookings;
    // Admin sees all bookings, regular user sees only theirs
    if (req.user.role === 'admin') {
      bookings = await Booking.findAll();
    } else {
      bookings = await Booking.findByUserId(req.user.id);
    }
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const createBooking = async (req, res) => {
  try {
    const { room_id, booking_date, start_time, duration, total_price } = req.body;
    const bookingData = {
      user_id: req.user.id,
      room_id,
      booking_date,
      start_time,
      duration,
      total_price,
      status: 'pending'
    };
    
    const bookingId = await Booking.create(bookingData);
    res.status(201).json({ id: bookingId, ...bookingData });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const updated = await Booking.updateStatus(req.params.id, req.body.status);
    if (updated) {
      res.json({ message: 'Booking status updated' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const deleted = await Booking.delete(req.params.id);
    if (deleted) {
      res.json({ message: 'Booking removed' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
};
