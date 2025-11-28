// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Sticky Header & Scroll Top Button
const header = document.getElementById('header');
const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    if (scrollBtn) {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }
});

if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Simple Fade In Animation on Scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});

// --- PASSWORD TOGGLE ---
document.addEventListener('DOMContentLoaded', () => {
    const togglePasswords = document.querySelectorAll('.toggle-password');
    togglePasswords.forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.tagName === 'INPUT') {
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
            }
        });
    });
});

// --- GLOBAL FORM VALIDATION & REDIRECT ---
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        // Prevent default HTML5 validation bubbles to use custom alerts
        form.setAttribute('novalidate', true);

        // Helper function to handle submission
        const handleSubmission = (e) => {
            e.preventDefault();
            
            let isValid = true;
            let errorMessage = '';
            
            const inputs = form.querySelectorAll('input, select, textarea');
            
            // Reset borders
            inputs.forEach(i => i.style.borderColor = '#e5e7eb');

            inputs.forEach(input => {
                // Ignore buttons and hidden inputs
                if (input.type !== 'submit' && input.type !== 'button' && input.type !== 'hidden') {
                    
                    // 1. Check Empty
                    if (!input.value.trim()) {
                        isValid = false;
                        input.style.borderColor = '#ef4444';
                        if (!errorMessage) errorMessage = 'Please fill the form';
                    }
                    
                    // 2. Check Email for '@'
                    if (input.type === 'email' && input.value.trim() !== '') {
                        if (!input.value.includes('@')) {
                            isValid = false;
                            input.style.borderColor = '#ef4444';
                            errorMessage = 'Please enter a valid email address with @';
                        }
                    }
                }
            });

            // 3. Check Password Match (Only for Signup)
            if (form.id === 'signupForm') {
                const passInput = form.querySelector('input[name="password"]');
                const confirmPassInput = form.querySelector('input[name="confirm_password"]');
                
                if (passInput && confirmPassInput) {
                    if (passInput.value !== confirmPassInput.value) {
                        isValid = false;
                        confirmPassInput.style.borderColor = '#ef4444';
                        errorMessage = 'Passwords do not match';
                    }
                }
            }

            if (!isValid) {
                alert(errorMessage);
            } else {
                // Success: Redirect to 404 page
                window.location.href = '404.html';
            }
        };

        // Attach listener to form submit
        form.addEventListener('submit', handleSubmission);

        // Fallback: Attach listener to buttons inside form (in case type="button")
        const buttons = form.querySelectorAll('button');
        buttons.forEach(btn => {
            if(btn.type !== 'submit') {
                btn.addEventListener('click', handleSubmission);
            }
        });
    });
});


// Mobile Dropdown Toggle Logic
const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

mobileDropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent link from navigating
        const container = toggle.parentElement;
        
        // Toggle the active class
        container.classList.toggle('active');
        
        // Optional: Close other dropdowns if you have multiple
        document.querySelectorAll('.mobile-dropdown-container').forEach(item => {
            if (item !== container) {
                item.classList.remove('active');
            }
        });
    });
});