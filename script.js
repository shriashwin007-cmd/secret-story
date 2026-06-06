document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Table Booking Modal
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.getElementById('modalCloseBtn');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    const openModal = () => { if (modal) modal.classList.add('active'); };
    const closeModal = () => { if (modal) modal.classList.remove('active'); };

    openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    // 4. Dual-Experience Toggle (Brunch vs Nightlife)
    const brunchBtn = document.getElementById('toggle-brunch');
    const nightBtn = document.getElementById('toggle-nightlife');
    const expLabel = document.getElementById('exp-label');
    const expTitle = document.getElementById('exp-title');
    const expDesc = document.getElementById('exp-desc');
    const expImg = document.getElementById('exp-img');
    const specItems = document.querySelector('.highlight-specs');

    const experiences = {
        brunch: {
            label: '12:00 PM - 6:00 PM',
            title: 'Sunny Glass-Roof Dining',
            desc: 'Bask in natural sunlight filtering through our towering glass architecture. Our afternoon experience features a calm botanical landscape, popular weekend fusion brunches, signature mocktails, and a curated Continental and Pan-Asian menu designed for social lunches.',
            img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
            specs: ['☀️ Naturally Lit', '🥗 Gourmet Platters', '🍹 Refreshing Infusions'],
        },
        nightlife: {
            label: '7:00 PM - 12:00 AM',
            title: 'Electric Night Lounge',
            desc: 'As the sun sets, Secret Story transforms. Dramatic curated lighting takes over the glass ceiling, the DJ takes the booth, and our full signature cocktail menu is unleashed. Premium bottle service, VIP upper-deck table bookings, and the city\'s finest nightlife experience await.',
            img: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&w=800&q=80',
            specs: ['🌙 DJ Nights', '🍸 Full Bar Menu', '🎊 VIP Upper Deck'],
        }
    };

    const setExperience = (mode) => {
        const data = experiences[mode];
        expLabel.textContent = data.label;
        expTitle.textContent = data.title;
        expDesc.textContent = data.desc;
        expImg.src = data.img;
        specItems.innerHTML = data.specs.map(s => `<span class="spec-item">${s}</span>`).join('');

        brunchBtn.classList.toggle('active', mode === 'brunch');
        nightBtn.classList.toggle('active', mode === 'nightlife');
    };

    if (brunchBtn && nightBtn) {
        brunchBtn.addEventListener('click', () => setExperience('brunch'));
        nightBtn.addEventListener('click', () => setExperience('nightlife'));
    }

    // 5. Table Booking Form → WhatsApp
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name    = document.getElementById('clientName').value;
            const phone   = document.getElementById('clientPhone').value;
            const guests  = document.getElementById('partyGuests').value;
            const zone    = document.getElementById('partyZone').value;
            const date    = document.getElementById('partyDate').value;
            const time    = document.getElementById('partyTime').value;

            const targetNumber = "918428015000"; // Secret Story's real reservation number

            let msg  = `Hi Secret Story! I would like to reserve a table.%0A%0A`;
            msg += `*Name:* ${encodeURIComponent(name)}%0A`;
            msg += `*WhatsApp:* ${encodeURIComponent(phone)}%0A`;
            msg += `*Guests:* ${encodeURIComponent(guests)}%0A`;
            msg += `*Preferred Zone:* ${encodeURIComponent(zone)}%0A`;
            msg += `*Date:* ${encodeURIComponent(date)}%0A`;
            msg += `*Time Slot:* ${encodeURIComponent(time)}`;
            msg += `%0A%0APlease confirm availability. Thank you!`;

            window.open(`https://wa.me/${targetNumber}?text=${msg}`, '_blank');
            closeModal();
            bookingForm.reset();
        });
    }

    // 6. Corporate Event Form → WhatsApp
    const partyForm = document.getElementById('partyForm');
    if (partyForm) {
        partyForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const host   = document.getElementById('eventHost').value;
            const phone  = document.getElementById('eventPhone').value;
            const type   = document.getElementById('eventType').value;
            const count  = document.getElementById('guestCount').value;
            const date   = document.getElementById('partyDate').value;

            const targetNumber = "918428015000";

            let msg  = `Hi Secret Story! I'd like to request a quote for a private event / corporate booking.%0A%0A`;
            msg += `*Contact Name:* ${encodeURIComponent(host)}%0A`;
            msg += `*WhatsApp:* ${encodeURIComponent(phone)}%0A`;
            msg += `*Event Type:* ${encodeURIComponent(type)}%0A`;
            msg += `*Estimated Guests:* ${encodeURIComponent(count)}%0A`;
            msg += `*Proposed Date:* ${encodeURIComponent(date)}`;
            msg += `%0A%0APlease share pricing packages and availability. Thank you!`;

            window.open(`https://wa.me/${targetNumber}?text=${msg}`, '_blank');
            partyForm.reset();
        });
    }

    // 7. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 120) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

});
