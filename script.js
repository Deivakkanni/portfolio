const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');
const skillBars = document.querySelectorAll('.skill-progress');
const form = document.querySelector('.contact-form');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling for Nav Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });

        // Close mobile menu
        navMenu.classList.remove('active');
    });
});

// Dark Mode Toggle
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '☀️';
} else {
    themeToggle.innerHTML = '🌙';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');

    if (isDark) {
        themeToggle.innerHTML = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Scroll-to-Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate skill bars when skills section is visible
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, section').forEach(el => {
    observer.observe(el);
});

// Skill Bars Animation
function animateSkillBars() {
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-progress');
        bar.style.width = width;
    });
}

// Contact Form Handling
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple form validation
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;

    if (name && email && message) {
        // Simulate form submission
        alert('Thank you for your message! I\'ll get back to you soon.');
        form.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Add fade-in class after page load for hero content (already handled by CSS)
window.addEventListener('load', () => {
    document.querySelector('.hero h1').classList.add('fadeInUp');
    document.querySelector('.hero p').classList.add('fadeInUp');
    document.querySelector('.cta-buttons').classList.add('fadeInUp');
});
