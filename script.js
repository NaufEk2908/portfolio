// Toggle menu icon
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

// Scroll sections active link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                const activeLink = document.querySelector('header nav a[href*=' + id + ']');
                if (activeLink) activeLink.classList.add('active');
            });
        };
    });

    // Remove toggle icon and navbar when click navbar link (scroll)
    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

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

if (isTouchDevice) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorOutline) cursorOutline.style.display = 'none';
    document.documentElement.style.cursor = 'auto';
} else {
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
const spotlightCards = document.querySelectorAll('.skills-box, .portfolio-card, .services-box');
spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});
