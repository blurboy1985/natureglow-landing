// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.textContent = navMenu.classList.contains('active') 
            ? '✕' 
            : '☰';
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.textContent = '☰';
        }
    });
});

// Scroll spy for active nav links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

function scrollSpy() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentSection)) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', scrollSpy);

// Buy button click handler
const ctaButton = document.getElementById('ctaButton');
const refundButton = document.getElementById('refundButton');

if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        document.getElementById('checkoutForm').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
}

if (refundButton) {
    refundButton.addEventListener('click', () => {
        alert('Our refund process is simple: just contact our support team within 30 days and we\'ll process your full refund. No questions asked!');
    });
}

// Checkout form submission
const checkoutForm = document.getElementById('checkoutForm');

if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            email: document.getElementById('email').value,
            fullName: document.getElementById('fullName').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value,
            country: document.getElementById('country').value,
            phone: document.getElementById('phone').value
        };
        
        // Validate required fields
        if (!formData.email || !formData.fullName || !formData.address || 
            !formData.city || !formData.state || !formData.zipCode || 
            !formData.country) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Simulate form submission
        showSuccessModal(formData.email);
        
        // Reset form
        checkoutForm.reset();
    });
}

// Success modal
const successModal = document.getElementById('successModal');
const modalEmail = document.getElementById('modalEmail');

function showSuccessModal(email) {
    if (modalEmail) {
        modalEmail.textContent = email;
    }
    
    if (successModal) {
        successModal.classList.add('active');
    }
}

function closeModal() {
    if (successModal) {
        successModal.classList.remove('active');
    }
}

// Close modal when clicking outside
if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeModal();
        }
    });
}

// Product image placeholders handler
document.addEventListener('DOMContentLoaded', () => {
    const placeholders = document.querySelectorAll('.image-placeholder img');
    
    placeholders.forEach(img => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            const placeholderDiv = document.createElement('div');
            placeholderDiv.className = 'product-image-placeholder';
            placeholderDiv.innerHTML = '<span>🌿</span><p>NatureGlow Ultimate Bundle</p>';
            img.parentElement.innerHTML = placeholderDiv.innerHTML;
        });
    });
});

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .review-card, .shipping-card, .product-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initial check
animateOnScroll();

window.addEventListener('scroll', animateOnScroll);

// Form validation
function validateForm() {
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    
    // Email validation
    if (email) {
        email.addEventListener('blur', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                email.style.borderColor = '#e74c3c';
            } else {
                email.style.borderColor = '#e0e0e0';
            }
        });
    }
    
    // Phone validation
    if (phone) {
        phone.addEventListener('blur', () => {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (phone.value.length > 0 && !phoneRegex.test(phone.value)) {
                phone.style.borderColor = '#e74c3c';
            } else {
                phone.style.borderColor = '#e0e0e0';
            }
        });
    }
}

// Run validation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', validateForm);
} else {
    validateForm();
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add to cart simulation
const buttons = document.querySelectorAll('.btn-primary');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        // Create visual feedback
        const originalText = this.innerHTML;
        this.innerHTML = '✓ Added to cart!';
        this.style.background = '#4CAF50';
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.background = '';
        }, 2000);
    });
});

// Tracking pixel simulation (replace with actual implementation)
function trackConversion() {
    // This would be replaced with actual analytics tracking
    if (window.ga) {
        // Google Analytics tracking
        window.ga('send', 'event', 'Checkout', 'Completed');
    }
}

// Add tracking to form submission
const originalSubmit = checkoutForm ? checkoutForm.onSubmit : null;
if (checkoutForm) {
    checkoutForm.addEventListener('submit', trackConversion);
}
