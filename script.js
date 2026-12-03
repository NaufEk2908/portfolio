// Toggle menu icon
const menuBtn = document.querySelector('#menu-icon');
const menuGlyph = menuBtn ? menuBtn.querySelector('i') : null;
const navbar = document.querySelector('.navbar');

function closeMobileMenu() {
    if (!menuBtn || !navbar) return;
    navbar.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (menuGlyph) menuGlyph.classList.remove('bx-x');
}

if (menuBtn && navbar) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        if (menuGlyph) menuGlyph.classList.toggle('bx-x', isOpen);
    });
}

// Scroll sections active link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
    const top = window.scrollY;

    sections.forEach(sec => {
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (id && top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });

    closeMobileMenu();
});

navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Typed JS
const multipleTextElement = document.querySelector('.multiple-text');
if (multipleTextElement) {
    const typed = new Typed('.multiple-text', {
        strings: ['Informatics Student', 'Web Developer', 'Curious Learner'],
        typeSpeed: 80,
        backSpeed: 80,
        backDelay: 1200,
        loop: true
    });
}

// Interactive Custom Cursor
const cursorDot = document.querySelector('.custom-cursor-dot');
const cursorOutline = document.querySelector('.custom-cursor-outline');

// Only run cursor animations if not a touch device
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (isTouchDevice || !cursorDot || !cursorOutline) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorOutline) cursorOutline.style.display = 'none';
} else {
    document.documentElement.classList.add('has-custom-cursor');
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Track mouse position
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate position for dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Custom outline lag animation (requestAnimationFrame)
    function animateOutline() {
        const ease = 0.15;
        outlineX += (mouseX - outlineX) * ease;
        outlineY += (mouseY - outlineY) * ease;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateOutline);
    }
    requestAnimationFrame(animateOutline);

    // Expand on hover
    const hoverables = document.querySelectorAll('a, button, input, textarea, select, .logo, #menu-icon, .social-media a, .footer-iconTop a');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hovered');
            cursorOutline.classList.add('hovered');
        });
        item.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hovered');
            cursorOutline.classList.remove('hovered');
        });
    });

    // Ripple effect on click
    window.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);

        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    });
}

// Background soft cursor glow spotlight tracking
const glowBg = document.createElement('div');
glowBg.className = 'cursor-glow-bg';
document.body.appendChild(glowBg);

window.addEventListener('mousemove', (e) => {
    glowBg.style.left = `${e.clientX}px`;
    glowBg.style.top = `${e.clientY}px`;
});

// Card Spotlight Glow coordinate tracking
const spotlightCards = document.querySelectorAll('.skills-box, .portfolio-card, .experience-card');
spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Contact Form Handling (static-safe feedback until a backend/Formspree endpoint is added)
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.querySelector('#contact-name')?.value.trim();
        const email = contactForm.querySelector('#contact-email')?.value.trim();
        const message = contactForm.querySelector('#contact-message')?.value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
            formStatus.className = 'form-status error';
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formStatus.textContent = 'Format alamat email tidak valid.';
            formStatus.className = 'form-status error';
            return;
        }

        formStatus.textContent =
            'Terima kasih! Formulir ini belum terhubung ke server email. Silakan hubungi saya langsung melalui LinkedIn atau Instagram di atas.';
        formStatus.className = 'form-status success';
        contactForm.reset();
    });
}
