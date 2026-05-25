const db = require('../config/db');

const Booking = {
  findAll: async () => {
    const query = `
      SELECT b.*, u.name as user_name, r.room_name 
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN rooms r ON b.room_id = r.id
      ORDER BY b.booking_date DESC, b.start_time DESC
    `;
    const [rows] = await db.query(query);
    return rows;
  },

  findByUserId: async (userId) => {
    const query = `
      SELECT b.*, r.room_name 
      FROM bookings b
      JOIN rooms r ON b.room_id = r.id
      WHERE b.user_id = ?
      ORDER BY b.booking_date DESC, b.start_time DESC
    `;
    const [rows] = await db.query(query, [userId]);
    return rows;
  },

  findById: async (id) => {
    const [rows] = await db.query('SELECT * FROM bookings WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (bookingData) => {
    const { user_id, room_id, booking_date, start_time, duration, total_price, status } = bookingData;
    const [result] = await db.query(
      'INSERT INTO bookings (user_id, room_id, booking_date, start_time, duration, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [user_id, room_id, booking_date, start_time, duration, total_price, status || 'pending']
    );
    return result.insertId;
  },

  updateStatus: async (id, status) => {
    const [result] = await db.query('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM bookings WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Booking;
