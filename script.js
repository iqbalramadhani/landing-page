document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
        }
    });

    // Academic Calendar (Kaldik) Logic
    const calendarDays = document.getElementById('calendar-days');
    const currentMonthEl = document.getElementById('current-month');
    const eventListEl = document.getElementById('event-list');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');

    let currentDate = new Date(); // Today
    
    // Demo Events Data
    const schoolEvents = [
        { date: '2026-04-10', title: 'Ujian Tengah Semester' },
        { date: '2026-04-15', title: 'Peringatan Hari Kartini (Lomba)' },
        { date: '2026-04-21', title: 'Hari Kartini' },
        { date: '2026-05-02', title: 'Hari Pendidikan Nasional' },
        { date: '2026-05-15', title: 'Study Tour Kelas 6' },
        { date: '2026-06-10', title: 'Ujian Akhir Semester' },
        { date: '2026-06-25', title: 'Penerimaan Rapor' }
    ];

    const monthNames = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    function renderCalendar(date) {
        // Clear previous days
        calendarDays.innerHTML = '';
        
        const year = date.getFullYear();
        const month = date.getMonth();
        
        // Update header
        currentMonthEl.textContent = `${monthNames[month]} ${year}`;
        
        // Get first day of month and total days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Populate events for this month in sidebar
        renderEventsForMonth(year, month);
        
        // Add empty cells for days before the 1st
        for (let i = 0; i < firstDay; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add('calendar-day', 'empty');
            calendarDays.appendChild(emptyDiv);
        }
        
        // Add actual days
        const today = new Date();
        
        for (let i = 1; i <= daysInMonth; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.classList.add('calendar-day');
            dayDiv.textContent = i;
            
            // Check if today
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayDiv.classList.add('today');
            }
            
            // Check if has event
            const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            const hasEvent = schoolEvents.find(e => e.date === dateString);
            
            if (hasEvent) {
                dayDiv.classList.add('has-event');
                dayDiv.title = hasEvent.title;
            }
            
            calendarDays.appendChild(dayDiv);
        }
    }

    function renderEventsForMonth(year, month) {
        eventListEl.innerHTML = '';
        const eventsThisMonth = schoolEvents.filter(e => {
            const eDate = new Date(e.date);
            return eDate.getFullYear() === year && eDate.getMonth() === month;
        });

        if (eventsThisMonth.length === 0) {
            eventListEl.innerHTML = '<li class="event-item"><div class="event-title">Tidak ada kegiatan di bulan ini.</div></li>';
            return;
        }

        eventsThisMonth.forEach(event => {
            const eDate = new Date(event.date);
            const li = document.createElement('li');
            li.classList.add('event-item');
            
            li.innerHTML = `
                <div class="event-date">${eDate.getDate()} ${monthNames[eDate.getMonth()]} ${eDate.getFullYear()}</div>
                <div class="event-title">${event.title}</div>
            `;
            eventListEl.appendChild(li);
        });
    }

    // Event listeners
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });

    // Initialize
    renderCalendar(currentDate);
});
