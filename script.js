/**
 * ==========================================================================
 * MEDILINK HEALTHCARE - PREMIUM CORE CLIENT ENGINE (VANILLA JS)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Execute Core UI Components Initialization
    initLoadingScreen();
    initStickyNavbar();
    initMobileNavigation();
    initScrollReveal();
    initStatCounters();
    initTestimonialSlider();
    initFaqAccordion();
    initBackToTop();
    initDoctorDirectoryFilter();
    initFormValidation();
});

/* ==========================================================================
   1. LOADING SCREEN ARCHITECTURE
   ========================================================================== */
function initLoadingScreen() {
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('fade-out');
            }, 400); // Smooth alpha transit window duration
        });
    }
}

/* ==========================================================================
   2. NAVBAR STICKY SUBSYSTEM
   ========================================================================== */
function initStickyNavbar() {
    const header = document.querySelector('.navbar-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
}

/* ==========================================================================
   3. MOBILE DRAWER INTERFACE CONTROL
   ========================================================================== */
function initMobileNavigation() {
    const toggleBtn = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = toggleBtn.querySelector('i');
            if(icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }
}

/* ==========================================================================
   4. SCROLL REVEAL ANIMATION MATRIX
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4.5;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    // Initial check to load elements visible on initialization viewport
    revealOnScroll();
}

/* ==========================================================================
   5. STATISTICAL COUNTER INTERSECTION OBSERVER MATRIX
   ========================================================================== */
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const startCounting = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // Total count acceleration ms timeline
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let current = 0;

        const timer = setInterval(() => {
            current += Math.ceil(target / (duration / stepTime));
            if (current >= target) {
                element.textContent = target.toLocaleString() + "+";
                clearInterval(timer);
            } else {
                element.textContent = current.toLocaleString();
            }
        }, stepTime);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounting(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => counterObserver.observe(num));
}

/* ==========================================================================
   6. AUTO-SLIDING TESTIMONIAL SLIDER FRAMEWORK
   ========================================================================== */
function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    let autoSlideInterval;

    const showSlide = (index) => {
        slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            if (idx === index) slide.classList.add('active');
        });
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    };

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => { clearInterval(autoSlideInterval); nextSlide(); });
        prevBtn.addEventListener('click', () => { clearInterval(autoSlideInterval); prevSlide(); });
    }

    // Anchor continuous background interval processing loop
    autoSlideInterval = setInterval(nextSlide, 6000);
}

/* ==========================================================================
   7. FAQ ACCORDION LOGIC
   ========================================================================== */
function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const currentItem = trigger.parentElement;
            const icon = trigger.querySelector('i');
            
            currentItem.classList.toggle('active');
            if (currentItem.classList.contains('active')) {
                icon.classList.replace('fa-plus', 'fa-minus');
            } else {
                icon.classList.replace('fa-minus', 'fa-plus');
            }
        });
    });
}

/* ==========================================================================
   8. BACK TO TOP FUNCTIONALITY
   ========================================================================== */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ==========================================================================
   9. CLINICAL CONSULTANT DIRECTORY FILTER MATRIX
   ========================================================================== */
function initDoctorDirectoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const doctorCards = document.querySelectorAll('.doctor-profile-card');
    
    if (filterButtons.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style state from peer buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetFilter = btn.getAttribute('data-filter');
            
            doctorCards.forEach(card => {
                const specialty = card.getAttribute('data-specialty');
                if (targetFilter === 'all' || specialty === targetFilter) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   10. SECURE FORM INTAKE VALIDATION SUBSYSTEM
   ========================================================================== */
function initFormValidation() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Field Anchor Extractions
        const nameInput = document.getElementById('patientName');
        const emailInput = document.getElementById('patientEmail');
        const phoneInput = document.getElementById('patientPhone');
        const deptInput = document.getElementById('deptSelect');

        // Validation Processing Elements
        if (nameInput.value.trim() === '') {
            showInputError('nameError'); isFormValid = false;
        } else { hideInputError('nameError'); }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showInputError('emailError'); isFormValid = false;
        } else { hideInputError('emailError'); }

        const phoneRegex = /^[6-9]\d{9}$/; // Direct mapping rule for Indian structural layouts
        if (!phoneRegex.test(phoneInput.value.trim())) {
            showInputError('phoneError'); isFormValid = false;
        } else { hideInputError('phoneError'); }

        if (deptInput.value === '') {
            showInputError('deptError'); isFormValid = false;
        } else { hideInputError('deptError'); }

        if (isFormValid) {
            alert('Success! Your appointment request has been securely queued. Our clinical intake team will reach out shortly.');
            form.reset();
        }
    });

    function showInputError(elementId) {
        document.getElementById(elementId).style.display = 'block';
    }

    function hideInputError(elementId) {
        document.getElementById(elementId).style.display = 'none';
    }
}