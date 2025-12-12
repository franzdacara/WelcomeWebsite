// ===== DOM Elements =====
const preloader = document.getElementById('preloader');
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const orderBtn = document.getElementById('orderBtn');
const orderModal = document.getElementById('orderModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal__overlay');
const orderForm = document.getElementById('orderForm');
const successPopup = document.getElementById('successPopup');
const liftBtn = document.getElementById('liftBtn');
const servicesContent = document.getElementById('servicesContent');
const backToTop = document.getElementById('backToTop');
const statNumbers = document.querySelectorAll('.stat__number');
const contactForm = document.getElementById('contactForm');

// Login Elements
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const loginModalClose = document.getElementById('loginModalClose');
const loginForm = document.getElementById('loginForm');
const loginNavItem = document.getElementById('loginNavItem');
const userNavItem = document.getElementById('userNavItem');
const userBtn = document.getElementById('userBtn');
const userDropdown = document.getElementById('userDropdown');
const logoutBtn = document.getElementById('logoutBtn');
const registerFromLogin = document.getElementById('registerFromLogin');
const loginPhone = document.getElementById('loginPhone');

// ===== Preloader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 500);
});

// ===== Header Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Back to Top Button
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }

    // Animate stats on scroll
    animateStats();
});

// ===== Mobile Navigation =====
navToggle.addEventListener('click', () => {
    navMenu.classList.add('show');
});

navClose.addEventListener('click', () => {
    navMenu.classList.remove('show');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== Order Modal =====
orderBtn.addEventListener('click', (e) => {
    e.preventDefault();
    orderModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    loadSavedData();
});

modalClose.addEventListener('click', closeOrderModal);

function closeOrderModal() {
    orderModal.classList.remove('show');
    document.body.style.overflow = '';
}

function closeLoginModal() {
    loginModal.classList.remove('show');
    document.body.style.overflow = '';
}

// Close modals when clicking overlay
document.querySelectorAll('.modal__overlay').forEach(overlay => {
    overlay.addEventListener('click', () => {
        orderModal.classList.remove('show');
        loginModal.classList.remove('show');
        document.body.style.overflow = '';
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (orderModal.classList.contains('show')) {
            closeOrderModal();
        }
        if (loginModal.classList.contains('show')) {
            closeLoginModal();
        }
    }
});

// ===== Phone Input - Only Numbers =====
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function(e) {
    // Remove any non-digit characters
    this.value = this.value.replace(/[^0-9]/g, '');
});

phoneInput.addEventListener('keypress', function(e) {
    // Only allow number keys
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
});

// ===== Order Form Submission =====
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    // Validate email (mandatory)
    if (!email) {
        showError('Email ID is mandatory!');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address!');
        return;
    }

    // Validate phone number (only digits, 10-15 characters)
    if (!/^[0-9]{10,15}$/.test(phone)) {
        showError('Please enter a valid phone number (10-15 digits)');
        return;
    }

    // Prepare form data
    const formData = {
        name: name,
        phone: phone,
        email: email,
        service: service,
        message: message,
        submittedAt: new Date().toISOString()
    };

    // Save to Local Storage
    saveToLocalStorage(formData);

    // Close modal
    closeOrderModal();

    // Show success popup
    showSuccessPopup();

    // Reset form
    orderForm.reset();
});

// ===== Local Storage Functions =====
function saveToLocalStorage(data) {
    // Get existing orders or create new array
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(data);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Save last submission for form pre-fill
    localStorage.setItem('lastOrderData', JSON.stringify(data));

    console.log('Order saved to local storage:', data);
    console.log('All orders:', orders);
}

function loadSavedData() {
    const savedData = localStorage.getItem('lastOrderData');
    if (savedData) {
        const data = JSON.parse(savedData);
        document.getElementById('name').value = data.name || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('email').value = data.email || '';
        if (data.service) {
            document.getElementById('service').value = data.service;
        }
    }
}

// ===== Success Popup =====
function showSuccessPopup() {
    successPopup.classList.add('show');
    
    setTimeout(() => {
        successPopup.classList.remove('show');
    }, 2500);
}

// Click to close success popup
successPopup.addEventListener('click', () => {
    successPopup.classList.remove('show');
});

// ===== Error Alert =====
function showError(message) {
    // Create custom alert
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(239, 68, 68, 0.3);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
    `;
    alertDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => alertDiv.remove(), 300);
    }, 3000);
}

// ===== Lift Button - Toggle Services =====
liftBtn.addEventListener('click', function() {
    // Toggle services content
    servicesContent.classList.toggle('show');
    this.classList.toggle('active');
    
    if (servicesContent.classList.contains('show')) {
        this.innerHTML = '<i class="fas fa-chevron-up"></i> Close';
        
        // Scroll to services section
        const servicesSection = document.getElementById('services');
        const headerHeight = header.offsetHeight;
        const targetPosition = servicesSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    } else {
        this.innerHTML = '<i class="fas fa-chevron-down"></i> Lift';
    }
});

// ===== Back to Top =====
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Animate Stats =====
let statsAnimated = false;

function animateStats() {
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight * 0.8;

    if (sectionTop < triggerPoint && !statsAnimated) {
        statsAnimated = true;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            animateNumber(stat, 0, target, 2000);
        });
    }
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (end - start) * easeOutQuart);
        
        element.textContent = current.toLocaleString() + '+';
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ===== Contact Form =====
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value,
        submittedAt: new Date().toISOString()
    };
    
    // Save contact to local storage
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push(formData);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    // Show success
    showSuccessPopup();
    
    // Reset form
    contactForm.reset();
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== Add Animation Keyframes =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ===== LOGIN FUNCTIONALITY =====

// Phone input for login - only numbers
loginPhone.addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});

loginPhone.addEventListener('keypress', function(e) {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
});

// Open Login Modal
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Close Login Modal
loginModalClose.addEventListener('click', closeLoginModal);

// Register from Login - opens Order modal
registerFromLogin.addEventListener('click', () => {
    closeLoginModal();
    setTimeout(() => {
        orderModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }, 300);
});

// User dropdown toggle
userBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('show');
    }
});

// Login Form Submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const phone = document.getElementById('loginPhone').value.trim();

    // Validate inputs
    if (!email || !phone) {
        showError('Please fill in all fields');
        return;
    }

    // Get orders from local storage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Find matching user
    const user = orders.find(order => 
        order.email.toLowerCase() === email.toLowerCase() && 
        order.phone === phone
    );

    if (user) {
        // Login successful
        loginUser(user);
        closeLoginModal();
        showLoginSuccessPopup();
        loginForm.reset();
    } else {
        showError('Invalid email or phone number. Please register first.');
    }
});

// Login User Function
function loginUser(userData) {
    // Save logged in user to local storage
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
    
    // Update UI
    updateLoginUI(true, userData);
    
    console.log('User logged in:', userData);
}

// Logout Function
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    updateLoginUI(false);
    userDropdown.classList.remove('show');
    showLogoutMessage();
});

// Update Login UI
function updateLoginUI(isLoggedIn, userData = null) {
    if (isLoggedIn && userData) {
        loginNavItem.style.display = 'none';
        userNavItem.style.display = 'block';
        
        // Update user info
        document.getElementById('userName').textContent = userData.name || 'User';
        document.getElementById('userFullName').textContent = userData.name || 'User';
        document.getElementById('userEmail').textContent = userData.email || '';
        document.getElementById('userPhone').textContent = userData.phone || '';
    } else {
        loginNavItem.style.display = 'block';
        userNavItem.style.display = 'none';
    }
}

// Show Login Success Popup
function showLoginSuccessPopup() {
    const popup = successPopup.querySelector('.success-popup__content');
    const originalH3 = popup.querySelector('h3').textContent;
    const originalP = popup.querySelector('p').textContent;
    
    popup.querySelector('h3').textContent = 'Login Success';
    popup.querySelector('p').textContent = 'Welcome back!';
    
    successPopup.classList.add('show');
    
    setTimeout(() => {
        successPopup.classList.remove('show');
        popup.querySelector('h3').textContent = originalH3;
        popup.querySelector('p').textContent = originalP;
    }, 2500);
}

// Show Logout Message
function showLogoutMessage() {
    const popup = successPopup.querySelector('.success-popup__content');
    const originalH3 = popup.querySelector('h3').textContent;
    const originalP = popup.querySelector('p').textContent;
    const icon = popup.querySelector('.success-popup__icon');
    
    popup.querySelector('h3').textContent = 'Logged Out';
    popup.querySelector('p').textContent = 'See you soon!';
    icon.innerHTML = '<i class="fas fa-sign-out-alt"></i>';
    
    successPopup.classList.add('show');
    
    setTimeout(() => {
        successPopup.classList.remove('show');
        popup.querySelector('h3').textContent = originalH3;
        popup.querySelector('p').textContent = originalP;
        icon.innerHTML = '<i class="fas fa-check"></i>';
    }, 2500);
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved data in local storage
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
        console.log('Found saved orders in local storage:', JSON.parse(savedOrders));
    }
    
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userData = JSON.parse(loggedInUser);
        updateLoginUI(true, userData);
        console.log('User already logged in:', userData);
    }
    
    // Trigger initial scroll check
    animateStats();
});
