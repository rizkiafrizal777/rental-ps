CREATE DATABASE IF NOT EXISTS rental_ps_db;
USE rental_ps_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_name VARCHAR(100) NOT NULL,
  console_type VARCHAR(50) NOT NULL,
  price_per_hour DECIMAL(10, 2) NOT NULL,
  status ENUM('available', 'booked', 'maintenance') DEFAULT 'available',
  image VARCHAR(255) DEFAULT 'default.jpg'
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  room_id INT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  duration INT NOT NULL, -- in hours
  total_price DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);

-- Dummy Data for testing (Password is 'password123' hashed with bcrypt)
INSERT IGNORE INTO users (id, name, email, password, role) VALUES 
(1, 'Admin User', 'admin@test.com', '$2b$10$7I.tU1qR40O93Qo5O/4JReR/2hWk3ZQKC4K.N9f7/1L6c5X9s4rG2', 'admin'),
(2, 'Regular User', 'user@test.com', '$2b$10$7I.tU1qR40O93Qo5O/4JReR/2hWk3ZQKC4K.N9f7/1L6c5X9s4rG2', 'user');

INSERT IGNORE INTO rooms (id, room_name, console_type, price_per_hour, status, image) VALUES 
(1, 'VIP Room 1', 'PS5', 25000.00, 'available', 'ps5.jpg'),
(2, 'Standard Room A', 'PS4', 15000.00, 'available', 'ps4.jpg'),
(3, 'VIP Room 2', 'PS5', 25000.00, 'maintenance', 'ps5.jpg');
