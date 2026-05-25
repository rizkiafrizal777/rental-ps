// admin.js

document.addEventListener('DOMContentLoaded', () => {
    if (!auth.isAuthenticated() || !auth.isAdmin()) {
        window.location.href = 'login.html';
        return;
    }

    setupNav();
    loadAdminRooms();
    loadAdminBookings();

    document.getElementById('addRoomForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const room_name = document.getElementById('roomName').value.trim();
        const console_type = document.getElementById('consoleType').value;
        const price_per_hour = document.getElementById('pricePerHour').value;

        try {
            await api.post('/rooms', { room_name, console_type, price_per_hour });
            alert('Room added successfully');
            document.getElementById('addRoomForm').reset();
            loadAdminRooms();
        } catch (error) {
            alert('Error adding room: ' + error.message);
        }
    });
});

function setupNav() {
    const navMenu = document.getElementById('navMenu');
    if (!navMenu) return;

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.className = 'btn btn-secondary';
    a.style.padding = '0.5rem 1rem';
    a.style.width = 'auto';
    a.style.fontSize = '0.8rem';
    a.textContent = 'Logout';
    a.onclick = (e) => {
        e.preventDefault();
        auth.logout();
    };
    li.appendChild(a);
    navMenu.appendChild(li);
}

const selectStyle = "background-color: #08080c; color: #f0f3f8; border: 1px solid rgba(0, 210, 255, 0.25); border-radius: 4px; padding: 0.4rem 0.8rem; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.85rem; outline: none; cursor: pointer; transition: all 0.3s;";

async function loadAdminRooms() {
    const tbody = document.getElementById('roomsAdminTable');
    try {
        const rooms = await api.get('/rooms');
        tbody.innerHTML = '';
        
        if (rooms.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="color: var(--text-muted);">No rooms found.</td></tr>';
            return;
        }

        rooms.forEach(room => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-family: var(--font-display); color: var(--primary-color);">${room.id}</td>
                <td><strong>${room.room_name.toUpperCase()}</strong></td>
                <td><span style="font-family: var(--font-display); color: var(--primary-color);">${room.console_type}</span></td>
                <td style="color: var(--primary-color); font-weight: 600;">Rp ${Number(room.price_per_hour).toLocaleString('id-ID')}</td>
                <td>
                    <select onchange="updateRoomStatus(${room.id}, this.value)" style="${selectStyle}">
                        <option value="available" ${room.status === 'available' ? 'selected' : ''}>Available</option>
                        <option value="booked" ${room.status === 'booked' ? 'selected' : ''}>Booked</option>
                        <option value="maintenance" ${room.status === 'maintenance' ? 'selected' : ''}>Maintenance</option>
                    </select>
                </td>
                <td>
                    <button onclick="deleteRoom(${room.id})" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; width: auto; font-family: var(--font-display); letter-spacing: 1px;">DELETE</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="6" class="error-msg">Error loading rooms</td></tr>`;
    }
}

async function updateRoomStatus(id, status) {
    try {
        await api.put(`/rooms/${id}`, { status });
    } catch (error) {
        alert('Failed to update room status');
        loadAdminRooms();
    }
}

async function deleteRoom(id) {
    if (!confirm('Are you sure you want to delete this room?')) return;
    try {
        await api.delete(`/rooms/${id}`);
        loadAdminRooms();
    } catch (error) {
        alert('Failed to delete room');
    }
}

async function loadAdminBookings() {
    const tbody = document.getElementById('bookingsAdminTable');
    try {
        const bookings = await api.get('/bookings');
        tbody.innerHTML = '';
        
        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center" style="color: var(--text-muted);">No bookings found.</td></tr>';
            return;
        }

        bookings.forEach(b => {
            const date = new Date(b.booking_date).toLocaleDateString('id-ID');
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-family: var(--font-display); color: var(--primary-color);">${b.id}</td>
                <td><strong>${b.user_name.toUpperCase()}</strong></td>
                <td>${b.room_name.toUpperCase()}</td>
                <td>${date} <span style="color: var(--text-muted); font-size: 0.85rem; margin-left: 0.25rem;">${b.start_time.substring(0, 5)}</span></td>
                <td>${b.duration} hr(s)</td>
                <td style="color: var(--primary-color); font-weight: 600;">Rp ${Number(b.total_price).toLocaleString('id-ID')}</td>
                <td>
                    <select onchange="updateBookingStatus(${b.id}, this.value)" style="${selectStyle}">
                        <option value="pending" ${b.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="completed" ${b.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${b.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>
                    <button onclick="deleteBooking(${b.id})" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; width: auto; font-family: var(--font-display); letter-spacing: 1px;">DELETE</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="8" class="error-msg">Error loading bookings</td></tr>`;
    }
}

async function updateBookingStatus(id, status) {
    try {
        await api.put(`/bookings/${id}`, { status });
    } catch (error) {
        alert('Failed to update booking status');
        loadAdminBookings();
    }
}

async function deleteBooking(id) {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    try {
        await api.delete(`/bookings/${id}`);
        loadAdminBookings();
    } catch (error) {
        alert('Failed to delete booking');
    }
}
