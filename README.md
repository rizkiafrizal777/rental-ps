# Sistem Reservasi Rental PS / Game Room

Aplikasi fullstack sederhana untuk reservasi rental PlayStation/Game Room.

## Teknologi
- **Backend:** Node.js, Express.js, MySQL, JWT, bcrypt
- **Frontend:** HTML, CSS, Vanilla JS, Fetch API

## Prasyarat
- Node.js terinstall di sistem.
- MySQL Server (misalnya menggunakan XAMPP/WAMP/Laragon atau MySQL Installer).

## Cara Setup dan Menjalankan

### 1. Database
1. Buka MySQL client (seperti phpMyAdmin atau MySQL Workbench atau command line).
2. Jalankan script `init.sql` yang ada di root folder project ini. Script ini akan membuat database `rental_ps_db` beserta tabel-tabel dan data dummy (user dan admin).

### 2. Backend
1. Buka terminal/command prompt, arahkan ke folder `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Pastikan konfigurasi database di file `backend/.env` sesuai dengan MySQL Anda (secara default menggunakan user `root` tanpa password).
4. Jalankan server backend:
   ```bash
   npm start
   ```
   (Server akan berjalan di `http://localhost:5000`)

### 3. Frontend
Frontend ini hanya menggunakan Vanilla HTML/CSS/JS, sehingga Anda dapat membukanya dengan beberapa cara:
- **Cara 1:** Buka file `frontend/index.html` langsung di browser.
- **Cara 2:** Gunakan Live Server extension di VS Code.
- **Cara 3:** Gunakan `npx serve` di dalam folder frontend:
  ```bash
  cd frontend
  npx serve
  ```

## Akun Dummy
Gunakan akun berikut untuk mencoba login:

**Admin:**
- Email: `admin@test.com`
- Password: `password123`

**User Biasa:**
- Email: `user@test.com`
- Password: `password123`
