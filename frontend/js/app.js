// app.js

document.addEventListener('DOMContentLoaded', () => {
    setupNav();
    
    // Only load dashboard specific things if we are on dashboard.html
    if (window.location.pathname.includes('dashboard.html')) {
        if (!auth.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
        }

        // Redirect admins to admin page
        if (auth.isAdmin()) {
            window.location.href = 'admin.html';
            return;
        }

        const user = auth.getUser();
        document.getElementById('userName').textContent = user.name.toUpperCase();

        loadRooms();
        loadMyBookings();
    }
});

function setupNav() {
    const navMenu = document.getElementById('navMenu');
    if (!navMenu) return;

    if (auth.isAuthenticated()) {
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
}

async function loadRooms() {
    const grid = document.getElementById('roomsGrid');
    
    try {
        const rooms = await api.get('/rooms');
        
        if (rooms.length === 0) {
            grid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; color: var(--text-muted);">No rooms available at the moment.</p>';
            return;
        }

        grid.innerHTML = '';
        rooms.forEach(room => {
            const card = document.createElement('div');
            card.className = 'room-card';
            
            const isAvailable = room.status === 'available';
            const badgeClass = room.status === 'maintenance' ? 'maintenance' : (isAvailable ? 'available' : 'booked');
            
            card.innerHTML = `
                <div class="room-img">${room.console_type}</div>
                <div class="room-info">
                    <h3 class="room-title">${room.room_name}</h3>
                    <div class="room-details">
                        <span class="price">Rp ${Number(room.price_per_hour).toLocaleString('id-ID')} <span style="font-size:0.75rem; color:var(--text-muted);">/ hr</span></span>
                        <span class="badge ${badgeClass}">${room.status.toUpperCase()}</span>
                    </div>
                    ${isAvailable ? `<a href="booking.html?id=${room.id}" class="btn">BOOK NOW</a>` : `<button class="btn" disabled>UNAVAILABLE</button>`}
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        grid.innerHTML = `<p class="error-msg" style="grid-column: 1/-1;">Failed to load rooms: ${error.message}</p>`;
    }
}

async function loadMyBookings() {
    const tbody = document.getElementById('bookingsTable');
    if (!tbody) return;

    try {
        const bookings = await api.get('/bookings');
        
        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="color: var(--text-muted);">No bookings found.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        bookings.forEach(b => {
            const date = new Date(b.booking_date).toLocaleDateString('id-ID');
            const tr = document.createElement('tr');
            
            // Map status color nicely
            let badgeClass = 'booked';
            if (b.status === 'confirmed' || b.status === 'completed') {
                badgeClass = 'available';
            } else if (b.status === 'cancelled') {
                badgeClass = 'maintenance';
            }

            tr.innerHTML = `
                <td>${date}</td>
                <td>${b.start_time.substring(0, 5)}</td>
                <td>${b.room_name}</td>
                <td>${b.duration} hour(s)</td>
                <td style="color: var(--primary-color); font-weight: 600;">Rp ${Number(b.total_price).toLocaleString('id-ID')}</td>
                <td><span class="badge ${badgeClass}">${b.status.toUpperCase()}</span></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="6" class="error-msg">Failed to load bookings.</td></tr>`;
    }
}
