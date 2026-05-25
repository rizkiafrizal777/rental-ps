const db = require('../config/db');

const Room = {
  findAll: async () => {
    const [rows] = await db.query('SELECT * FROM rooms');
    return rows;
  },

  findById: async (id) => {
    const [rows] = await db.query('SELECT * FROM rooms WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (roomData) => {
    const { room_name, console_type, price_per_hour, image, status } = roomData;
    const [result] = await db.query(
      'INSERT INTO rooms (room_name, console_type, price_per_hour, image, status) VALUES (?, ?, ?, ?, ?)',
      [room_name, console_type, price_per_hour, image || 'default.jpg', status || 'available']
    );
    return result.insertId;
  },

  update: async (id, roomData) => {
    const { room_name, console_type, price_per_hour, image, status } = roomData;
    const [result] = await db.query(
      'UPDATE rooms SET room_name = ?, console_type = ?, price_per_hour = ?, image = ?, status = ? WHERE id = ?',
      [room_name, console_type, price_per_hour, image, status, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM rooms WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Room;
