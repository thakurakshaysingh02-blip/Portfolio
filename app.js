// Portfolio JavaScript - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initSkillBars();
    initContactForm();
    initTypingAnimation();
    initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Active navigation link based on scroll position
    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Initialize on load
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        const scrollY = window.scrollY;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    // If we're at the very top, highlight home
    if (window.scrollY < 150) {
        currentSection = 'hero';
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                let offsetTop;
                
                // Special handling for hero section to go to very top
                if (targetId === 'hero') {
                    offsetTop = 0;
                } else {
                    offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                }
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const navToggle = document.getElementById('nav-toggle');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });
}

// Scroll animations for elements
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger skill bar animations when skills section is visible
                if (entry.target.classList.contains('skills')) {
                    setTimeout(() => animateSkillBars(), 300);
                }
                
                // Add staggered animation for timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    const index = Array.from(document.querySelectorAll('.timeline-item')).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.2}s`;
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.section, .project-card, .timeline-item, .contact-item, .skill-category');
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Add slight delay for staggered effect
        if (element.classList.contains('project-card') || element.classList.contains('skill-category')) {
            element.style.transitionDelay = `${(index % 4) * 0.1}s`;
        }
        
        observer.observe(element);
    });
}

// Skill bar animations
function initSkillBars() {
    // Initialize skill bars with proper data attributes
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        const skillName = item.querySelector('.skill-name');
        const progressBar = item.querySelector('.skill-progress');
        const width = progressBar.getAttribute('data-width');
        
        // Add percentage display to skill name
        if (skillName && width) {
            skillName.setAttribute('data-level', `${width}%`);
        }
    });
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        const width = bar.getAttribute('data-width');
        
        setTimeout(() => {
            bar.style.width = width + '%';
            
            // Add a slight bounce effect
            setTimeout(() => {
                bar.style.transform = 'scaleY(1.1)';
                setTimeout(() => {
                    bar.style.transform = 'scaleY(1)';
                    bar.style.transition += ', transform 0.2s ease';
                }, 100);
            }, 500);
        }, index * 150); // Stagger the animations more
    });
}

// Enhanced typing animation for hero section
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-animation');
    if (!typingElement) return;

    const text = 'Thakur Akshay Singh';
    const typingSpeed = 80;
    const pauseDuration = 2000;
    const startDelay = 500;

    let index = 0;

    function typeText() {
        if (index < text.length) {
            typingElement.textContent = text.slice(0, index + 1);
            index++;
            setTimeout(typeText, typingSpeed);
        } else {
            // Remove the blinking cursor after typing is complete
            setTimeout(() => {
                typingElement.style.borderRight = 'none';
            }, pauseDuration);
        }
    }

    // Start the animation after a brief delay
    setTimeout(typeText, startDelay);
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const subject = formData.get('subject').trim();
        const message = formData.get('message').trim();
        
        // Validation
        const errors = [];
        
        if (!name) errors.push('Name is required');
        if (name.length < 2) errors.push('Name must be at least 2 characters');
        
        if (!email) errors.push('Email is required');
        if (!isValidEmail(email)) errors.push('Please enter a valid email address');
        
        if (!subject) errors.push('Subject is required');
        if (subject.length < 3) errors.push('Subject must be at least 3 characters');
        
        if (!message) errors.push('Message is required');
        if (message.length < 10) errors.push('Message must be at least 10 characters');
        
        if (errors.length > 0) {
            showNotification('Please fix the following errors:\n• ' + errors.join('\n• '), 'error');
            
            // Highlight first error field
            const firstErrorField = getFirstErrorField([name, email, subject, message]);
            if (firstErrorField) {
                firstErrorField.focus();
            }
            return;
        }
        
        // Simulate form submission
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        submitButton.style.opacity = '0.7';
        
        // Simulate API call with more realistic timing
        setTimeout(() => {
            showNotification(
                `Thank you ${name}! Your message has been sent successfully.\nI'll get back to you within 24 hours at ${email}.`, 
                'success'
            );
            contactForm.reset();
            
            // Clear any existing validation styles
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.classList.remove('error', 'success');
            });
            
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            submitButton.style.opacity = '1';
        }, 2000);
    });

    // Real-time validation for inputs
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Clear validation styles when user starts typing
            this.classList.remove('error', 'success');
            
            // Add success styling for valid fields as user types
            if (this.value.trim().length > 0) {
                setTimeout(() => validateField(this), 500);
            }
        });
    });
}

function getFirstErrorField(values) {
    const fields = document.querySelectorAll('#contactForm input, #contactForm textarea');
    for (let i = 0; i < values.length; i++) {
        if (!values[i] || (typeof values[i] === 'string' && values[i].trim().length === 0)) {
            return fields[i];
        }
    }
    return null;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let minLength = 1;
    
    switch (field.type) {
        case 'email':
            isValid = value && isValidEmail(value);
            break;
        case 'text':
            minLength = field.name === 'name' ? 2 : (field.name === 'subject' ? 3 : 1);
            isValid = value.length >= minLength;
            break;
        default:
            if (field.tagName.toLowerCase() === 'textarea') {
                minLength = 10;
            }
            isValid = value.length >= minLength;
    }
    
    field.classList.toggle('error', !isValid && value.length > 0);
    field.classList.toggle('success', isValid && value.length > 0);
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 400px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        white-space: pre-line;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        cursor: pointer;
        line-height: 1.4;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = 'var(--color-teal-500)';
            notification.innerHTML = `<i class="fas fa-check-circle" style="margin-right: 8px;"></i>${message}`;
            break;
        case 'error':
            notification.style.backgroundColor = 'var(--color-red-500)';
            notification.innerHTML = `<i class="fas fa-exclamation-circle" style="margin-right: 8px;"></i>${message}`;
            break;
        default:
            notification.style.backgroundColor = 'var(--color-slate-500)';
            notification.innerHTML = `<i class="fas fa-info-circle" style="margin-right: 8px;"></i>${message}`;
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after duration based on message length
    const autoRemoveDelay = Math.max(5000, message.length * 50);
    const timeoutId = setTimeout(() => {
        removeNotification(notification);
    }, autoRemoveDelay);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        clearTimeout(timeoutId);
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Utility functions for enhanced interactions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced scroll effects with parallax
window.addEventListener('scroll', debounce(() => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background');
    
    parallaxElements.forEach(element => {
        const speed = 0.3;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Update progress indicator for page scroll
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled_percentage = (winScroll / height) * 100;
    
    // You could add a scroll progress bar here if desired
}, 10));

// Add loading animation for the page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
    }, 100);
});

// Enhanced hover effects for interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Project cards enhanced hover
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.4)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
    });
    
    // Skill categories enhanced hover
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.addEventListener('mouseenter', () => {
            category.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        category.addEventListener('mouseleave', () => {
            category.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Close any notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => removeNotification(notification));
    }
});

// Add intersection observer for fade-in animations
const observeElements = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    document.querySelectorAll('.section, .project-card, .skill-category, .timeline-item').forEach(el => {
        observer.observe(el);
    });
};

// Initialize enhanced animations
document.addEventListener('DOMContentLoaded', observeElements);

// Smooth reveal animation styles
const revealStyles = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    @media (prefers-reduced-motion: reduce) {
        .animate-in {
            transition: none;
        }
    }
`;

// Add the styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = revealStyles;
document.head.appendChild(styleSheet);