// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initFormHandling();
    initCountdown();
    initAnimations();
    initScrollToTop();
    initMobileMenu();
    initCourseSearch();
    
    // Add loading animation
    document.body.classList.add('loaded');
}

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 70;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    const navMenu = document.getElementById('nav-menu');
                    const hamburger = document.getElementById('hamburger');
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', () => {
        updateActiveNavLink();
        updateNavbarBackground();
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    const scrollY = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const sectionHeight = section.offsetHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.id;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Update navbar background on scroll
function updateNavbarBackground() {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Scroll effects and animations
function initScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.course-card, .author-card, .category-card, .pricing-card'
    );
    
    animateElements.forEach(element => {
        element.classList.add('animate-element');
        observer.observe(element);
    });
}

// Form handling
function initFormHandling() {
    // Registration form
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Search form
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
}

// Handle registration form submission
function handleRegistrationSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName') || e.target.querySelector('input[placeholder="First Name"]').value;
    const lastName = formData.get('lastName') || e.target.querySelector('input[placeholder="Last Name"]').value;
    const email = formData.get('email') || e.target.querySelector('input[placeholder="Email*"]').value;
    const subject = formData.get('subject') || e.target.querySelector('select').value;
    const phone = formData.get('phone') || e.target.querySelector('input[placeholder="Phone"]').value;
    
    // Basic validation
    if (!firstName || !lastName || !email || !subject) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('.register-now-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'REGISTERING...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification(`Thank you ${firstName}! Your registration has been submitted successfully.`, 'success');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formInputs = e.target.querySelectorAll('input, textarea');
    const formData = {};
    
    formInputs.forEach(input => {
        if (input.value.trim() === '') {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        formData[input.placeholder.toLowerCase()] = input.value;
    });
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('.contact-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'SENDING...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Handle search functionality
function handleSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm === '') {
        showNotification('Please enter a course name to search.', 'warning');
        return;
    }
    
    // Simulate search - scroll to courses section
    const coursesSection = document.getElementById('features');
    if (coursesSection) {
        coursesSection.scrollIntoView({ behavior: 'smooth' });
        
        // Highlight matching courses
        const courseCards = document.querySelectorAll('.course-card');
        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent.toLowerCase();
            const description = card.querySelector('.course-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm.toLowerCase()) || description.includes(searchTerm.toLowerCase())) {
                card.style.border = '2px solid var(--primary-color)';
                card.style.transform = 'scale(1.02)';
                
                setTimeout(() => {
                    card.style.border = '';
                    card.style.transform = '';
                }, 3000);
            }
        });
    }
    
    showNotification(`Searching for "${searchTerm}"...`, 'info');
}

// Countdown timer
function initCountdown() {
    // Set countdown to 30 days from now (for demo purposes)
    const countdownDate = new Date().getTime() + (30 * 24 * 60 * 60 * 1000);
    
    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display
        const countdownNumbers = document.querySelectorAll('.countdown-number');
        if (countdownNumbers.length >= 4) {
            countdownNumbers[0].textContent = String(days).padStart(2, '0');
            countdownNumbers[1].textContent = String(hours).padStart(2, '0');
            countdownNumbers[2].textContent = String(minutes).padStart(2, '0');
            countdownNumbers[3].textContent = String(seconds).padStart(2, '0');
        }
        
        // If countdown is over
        if (distance < 0) {
            clearInterval(countdownTimer);
            countdownNumbers.forEach(number => {
                number.textContent = '00';
            });
        }
    }, 1000);
}

// Initialize animations
function initAnimations() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-element {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-element.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .course-card:nth-child(even) {
            animation-delay: 0.2s;
        }
        
        .course-card:nth-child(3n) {
            animation-delay: 0.4s;
        }
    `;
    document.head.appendChild(style);
}

// Scroll to top functionality
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Course search functionality
function initCourseSearch() {
    const courseCards = document.querySelectorAll('.course-card');
    
    // Add hover effects
    courseCards.forEach(card => {
        const enrollBtn = card.querySelector('.enroll-btn');
        
        if (enrollBtn) {
            enrollBtn.addEventListener('click', () => {
                const courseTitle = card.querySelector('.course-title').textContent;
                showNotification(`Enrolling in "${courseTitle}"...`, 'success');
                
                // Simulate enrollment process
                const originalText = enrollBtn.textContent;
                enrollBtn.textContent = 'ENROLLING...';
                enrollBtn.disabled = true;
                
                setTimeout(() => {
                    enrollBtn.textContent = 'ENROLLED ✓';
                    enrollBtn.style.background = 'var(--success-color)';
                    
                    setTimeout(() => {
                        enrollBtn.textContent = originalText;
                        enrollBtn.style.background = '';
                        enrollBtn.disabled = false;
                    }, 2000);
                }, 1500);
            });
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: var(--shadow-medium);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 5px;
        right: 10px;
        font-size: 20px;
        cursor: pointer;
        font-weight: bold;
    `;
    closeBtn.addEventListener('click', () => notification.remove());
    
    notification.appendChild(closeBtn);
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Add CSS animations if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    return colors[type] || colors.info;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Pricing card interactions
function initPricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        const pricingBtn = card.querySelector('.pricing-btn');
        
        if (pricingBtn) {
            pricingBtn.addEventListener('click', () => {
                const planName = card.querySelector('.plan-name').textContent;
                const planPrice = card.querySelector('.amount').textContent;
                
                showNotification(`Selected ${planName} plan ($${planPrice}/month). Redirecting to checkout...`, 'success');
            });
        }
    });
}

// Initialize pricing cards
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initPricingCards, 500);
});

// Smooth reveal animations on scroll
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.hero-title, .section-title, .course-card, .author-card');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(element);
    });
}

// Initialize scroll reveal
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initScrollReveal, 100);
});

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Add keyboard navigation support
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape') {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('nav-menu');
            
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
        
        // Press 'Ctrl + /' to focus search
        if (e.ctrlKey && e.key === '/') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
}

// Initialize keyboard navigation
document.addEventListener('DOMContentLoaded', initKeyboardNavigation);

// Performance optimization
function initPerformanceOptimizations() {
    // Debounce scroll events
    let scrollTimeout;
    const originalScrollHandler = window.onscroll;
    
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            updateActiveNavLink();
            updateNavbarBackground();
        }, 10);
    }, { passive: true });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', initPerformanceOptimizations);

// Console welcome message
console.log(`
🎓 Welcome to EduCom!
📚 Educational Platform
✨ Built with vanilla HTML, CSS, and JavaScript
🚀 Version 1.0

Features included:
- Responsive design
- Smooth scrolling
- Form validation
- Mobile menu
- Scroll animations
- Countdown timer
- Search functionality
- And more!
`);

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker would be registered here in a real application
        console.log('Service Worker support detected');
    });
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isValidEmail,
        showNotification,
        initializeApp
    };
}
