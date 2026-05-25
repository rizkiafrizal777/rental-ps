const Room = require('../models/roomModel');

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.findAll();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const createRoom = async (req, res) => {
  try {
    const roomId = await Room.create(req.body);
    res.status(201).json({ id: roomId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateRoom = async (req, res) => {
  try {
    const updated = await Room.update(req.params.id, req.body);
    if (updated) {
      res.json({ message: 'Room updated' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const deleted = await Room.delete(req.params.id);
    if (deleted) {
      res.json({ message: 'Room removed' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};
