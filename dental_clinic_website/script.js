// Sticky Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    if (navLinks.style.display === 'flex' && window.innerWidth <= 768) {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'var(--glass-bg)';
        navLinks.style.backdropFilter = 'blur(12px)';
        navLinks.style.padding = '1.5rem';
        navLinks.style.boxShadow = 'var(--soft-shadow)';
        navLinks.style.borderBottom = '1px solid var(--glass-border)';
    }
});

// Reset mobile menu styles on resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.width = 'auto';
        navLinks.style.background = 'transparent';
        navLinks.style.padding = '0';
        navLinks.style.boxShadow = 'none';
        navLinks.style.borderBottom = 'none';
    } else {
        navLinks.style.display = 'none';
    }
});

// Smooth Scrolling logic
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
                    navLinks.style.display = 'none';
                }
            }
        }
    });
});

// Before / After Slider Logic
const slider = document.getElementById('baSlider');
const handle = document.getElementById('baHandle');
const beforeImage = document.querySelector('.ba-before');

if (slider && handle && beforeImage) {
    let isDown = false;

    slider.addEventListener('mousedown', () => isDown = true);
    window.addEventListener('mouseup', () => isDown = false);
    window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        moveSlider(e.clientX);
    });

    slider.addEventListener('touchstart', () => isDown = true);
    window.addEventListener('touchend', () => isDown = false);
    window.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        moveSlider(e.touches[0].clientX);
    });

    function moveSlider(clientX) {
        const sliderRect = slider.getBoundingClientRect();
        let position = clientX - sliderRect.left;

        if (position < 0) position = 0;
        if (position > sliderRect.width) position = sliderRect.width;

        const percentage = (position / sliderRect.width) * 100;

        handle.style.left = `${percentage}%`;
        beforeImage.style.width = `${percentage}%`;
    }
}

// Testimonials Carousel Logic
const track = document.getElementById('testimonialsTrack');
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;
const totalSlides = dots.length;

function updateCarousel() {
    if (!track) return;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

if (prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
}

// Booking Form Submission feedback loop
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('.submit-btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = 'Booking Confirmed <i class="fa-solid fa-check-double"></i>';
        btn.style.backgroundColor = '#10B981'; // Success Green

        setTimeout(() => {
            bookingForm.reset();
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 3000);
    });
}

// Initial Call
updateCarousel();
