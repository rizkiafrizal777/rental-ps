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
    const fields = [];
    const values = [];
    
    if (roomData.room_name !== undefined) {
      fields.push('room_name = ?');
      values.push(roomData.room_name);
    }
    if (roomData.console_type !== undefined) {
      fields.push('console_type = ?');
      values.push(roomData.console_type);
    }
    if (roomData.price_per_hour !== undefined) {
      fields.push('price_per_hour = ?');
      values.push(roomData.price_per_hour);
    }
    if (roomData.image !== undefined) {
      fields.push('image = ?');
      values.push(roomData.image);
    }
    if (roomData.status !== undefined) {
      fields.push('status = ?');
      values.push(roomData.status);
    }
    
    if (fields.length === 0) return 0;
    
    values.push(id);
    const [result] = await db.query(
      `UPDATE rooms SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM rooms WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Room;
