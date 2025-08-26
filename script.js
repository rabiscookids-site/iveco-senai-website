// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeContactForm();
    initializeMobileMenu();
    
    // Add scroll event listener for navbar
    window.addEventListener('scroll', handleNavbarScroll);
    
    console.log('Iveco + SENAI Website Initialized');
    
    // Initialize Charts
    initializeCharts();
    
    // Initialize chart period controls
    initializeChartControls();
    
    // Initialize login modal
    initializeLoginModal();
    
    // Initialize Excel export functionality
    initializeExcelExport();
});

// Chart Functions
function initializeCharts() {
    // Initialize Emissions Chart
    const emissionsChart = document.getElementById('emissionsChart');
    if (emissionsChart) {
        createEmissionsChart(emissionsChart);
    }
    
    // Initialize Energy Chart
    const energyChart = document.getElementById('energyChart');
    if (energyChart) {
        createEnergyChart(energyChart);
    }
}

function createEmissionsChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 400;
    const height = canvas.height = 200;
    
    // Data for last 6 months
    const months = ['Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan'];
    const targets = [1300, 1280, 1250, 1220, 1200, 1100];
    const actual = [1420, 1380, 1350, 1290, 1247, 1125];
    
    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);
    
    // Chart area
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Find min and max values
    const maxValue = Math.max(...targets, ...actual) * 1.1;
    const minValue = Math.min(...targets, ...actual) * 0.9;
    
    // Draw grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight * i) / 5;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw month labels
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i < months.length; i++) {
        const x = padding + (chartWidth * i) / (months.length - 1);
        ctx.fillText(months[i], x, height - 10);
    }
    
    // Draw target line
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < targets.length; i++) {
        const x = padding + (chartWidth * i) / (targets.length - 1);
        const y = padding + chartHeight - ((targets[i] - minValue) / (maxValue - minValue)) * chartHeight;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // Draw actual emissions line
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < actual.length; i++) {
        const x = padding + (chartWidth * i) / (actual.length - 1);
        const y = padding + chartHeight - ((actual[i] - minValue) / (maxValue - minValue)) * chartHeight;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // Draw data points
    for (let i = 0; i < targets.length; i++) {
        const x = padding + (chartWidth * i) / (targets.length - 1);
        
        // Target points
        const targetY = padding + chartHeight - ((targets[i] - minValue) / (maxValue - minValue)) * chartHeight;
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(x, targetY, 4, 0, 2 * Math.PI);
        ctx.fill();
        
        // Actual points
        const actualY = padding + chartHeight - ((actual[i] - minValue) / (maxValue - minValue)) * chartHeight;
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(x, actualY, 4, 0, 2 * Math.PI);
        ctx.fill();
    }
}

function createEnergyChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 300;
    const height = canvas.height = 300;
    
    // Energy data
    const data = [
        { label: 'Solar', value: 48, color: '#fbbf24' },
        { label: 'Eólica', value: 24, color: '#10b981' },
        { label: 'Hidrelétrica', value: 10, color: '#3b82f6' },
        { label: 'Convencional', value: 18, color: '#9ca3af' }
    ];
    
    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);
    
    // Chart center and radius
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = 120;
    const innerRadius = 70;
    
    let currentAngle = -Math.PI / 2; // Start at top
    
    // Draw donut segments with border
    data.forEach(segment => {
        const sliceAngle = (segment.value / 100) * 2 * Math.PI;
        
        // Draw outer arc with shadow
        ctx.shadowColor = 'rgba(0,0,0,0.1)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        ctx.fillStyle = segment.color;
        ctx.beginPath();
        ctx.arc(centerX, centerY, outerRadius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        ctx.fill();
        
        // Draw border
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        currentAngle += sliceAngle;
    });
    
    // Draw center circle (white background for text)
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius - 2, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Draw center text
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 24px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('82%', centerX, centerY - 8);
    
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter';
    ctx.fillText('Renovável', centerX, centerY + 12);
}

// Export functions for potential external use
window.chartFunctions = {
    initializeCharts,
    createEmissionsChart,
    createEnergyChart
};

/**
 * Initialize Navigation Functionality
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero-section');
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                scrollToSection(targetId);
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const hamburger = document.getElementById('hamburger');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Highlight active navigation link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Initialize Smooth Scrolling
 */
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                scrollToSection(targetId);
            }
        });
    });
}

/**
 * Scroll to specific section with smooth animation
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Handle navbar scroll effects
 */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

/**
 * Initialize scroll animations
 */
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for cards
                if (entry.target.classList.contains('transparency-grid')) {
                    const cards = entry.target.querySelectorAll('.transparency-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('fade-in', 'visible');
                        }, index * 200);
                    });
                }
                
                // Add animation for stats
                if (entry.target.classList.contains('about-stats')) {
                    const statItems = entry.target.querySelectorAll('.stat-item');
                    statItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('fade-in', 'visible');
                            animateNumber(item.querySelector('.stat-number'));
                        }, index * 300);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animations
    const animatedElements = document.querySelectorAll(
        '.section-header, .about-content, .transparency-grid, .ranking-container, ' +
        '.contact-content, .about-stats, .transparency-card, .supplier-row, ' +
        '.reports-grid, .report-card, .timeline-item, .cert-card, ' +
        '.carbon-goals-container, .goal-item, .partner-card, .supplier-item, .institution-item, ' +
        '.kpi-grid, .kpi-card, .dashboard-charts, .chart-container, .metrics-table-container, .action-grid'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Add hover animations to interactive elements
    addHoverAnimations();
}

/**
 * Add hover animations to interactive elements
 */
function addHoverAnimations() {
    // Button hover effects
    const buttons = document.querySelectorAll('.cta-button, .submit-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Card hover effects
    const cards = document.querySelectorAll('.transparency-card, .floating-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Social link hover effects
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) rotate(360deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
}

/**
 * Animate numbers counting up
 * @param {Element} element - The element containing the number
 */
function animateNumber(element) {
    const finalNumber = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const increment = finalNumber / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= finalNumber) {
            current = finalNumber;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('%')) {
            element.textContent = Math.floor(current) + '%';
        } else if (element.textContent.includes('+')) {
            element.textContent = Math.floor(current) + '+';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/**
 * Initialize contact form functionality
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validate form
            if (validateForm(name, email, message)) {
                // Simulate form submission
                submitContactForm(name, email, message);
            }
        });
        
        // Add real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

/**
 * Validate form fields
 * @param {string} name - Name field value
 * @param {string} email - Email field value
 * @param {string} message - Message field value
 * @returns {boolean} - Whether form is valid
 */
function validateForm(name, email, message) {
    let isValid = true;
    
    // Validate name
    if (!name || name.trim().length < 2) {
        showFieldError('name', 'Nome deve ter pelo menos 2 caracteres');
        isValid = false;
    } else {
        clearFieldError('name');
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showFieldError('email', 'Por favor, insira um e-mail válido');
        isValid = false;
    } else {
        clearFieldError('email');
    }
    
    // Validate message
    if (!message || message.trim().length < 10) {
        showFieldError('message', 'Mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    } else {
        clearFieldError('message');
    }
    
    return isValid;
}

/**
 * Validate individual field
 * @param {Element} field - The field element to validate
 */
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    switch (fieldName) {
        case 'name':
            if (value.length < 2) {
                showFieldError('name', 'Nome deve ter pelo menos 2 caracteres');
            } else {
                clearFieldError('name');
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError('email', 'Por favor, insira um e-mail válido');
            } else {
                clearFieldError('email');
            }
            break;
        case 'message':
            if (value.length < 10) {
                showFieldError('message', 'Mensagem deve ter pelo menos 10 caracteres');
            } else {
                clearFieldError('message');
            }
            break;
    }
}

/**
 * Show field error
 * @param {string} fieldName - Name of the field
 * @param {string} message - Error message
 */
function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.parentElement;
    
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#dc2626';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    formGroup.appendChild(errorElement);
}

/**
 * Clear field error
 * @param {string} fieldName - Name of the field
 */
function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const formGroup = field.parentElement;
    
    field.classList.remove('error');
    
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

/**
 * Submit contact form
 * @param {string} name - Name from form
 * @param {string} email - Email from form
 * @param {string} message - Message from form
 */
function submitContactForm(name, email, message) {
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showSuccessMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        
        // Reset form
        document.getElementById('contactForm').reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        console.log('Contact form submitted:', { name, email, message });
    }, 2000);
}

/**
 * Show success message
 * @param {string} message - Success message to display
 */
function showSuccessMessage(message) {
    // Remove existing success message
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create success message element
    const successElement = document.createElement('div');
    successElement.className = 'success-message';
    successElement.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Style the success message
    successElement.style.cssText = `
        background: linear-gradient(135deg, var(--light-green), #dcfce7);
        color: var(--dark-green);
        padding: 1rem;
        border-radius: var(--border-radius);
        border: 1px solid var(--primary-green);
        margin-top: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
    `;
    
    // Insert after form
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(successElement, form.nextSibling);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successElement.remove();
    }, 5000);
}

/**
 * Initialize mobile menu functionality
 */
function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
        
        // Close mobile menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

/**
 * Initialize login modal functionality
 */
function initializeLoginModal() {
    const loginForm = document.getElementById('loginForm');
    const modal = document.getElementById('loginModal');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate login process
            const idMatricula = document.getElementById('loginId').value;
            const password = document.getElementById('loginPassword').value;
            
            if (idMatricula && password) {
                simulateLogin(idMatricula);
            }
        });
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeLoginModal();
            }
        });
    }
}

/**
 * Show login modal
 */
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Focus on ID field
        setTimeout(() => {
            const idInput = document.getElementById('loginId');
            if (idInput) idInput.focus();
        }, 300);
    }
}

/**
 * Close login modal
 */
function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form
        const form = document.getElementById('loginForm');
        if (form) form.reset();
    }
}

/**
 * Simulate login process
 */
function simulateLogin(email) {
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    
    // Show loading state
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...';
    loginBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success and close modal
        showLoginSuccess(email);
        closeLoginModal();
        
        // Reset button
        loginBtn.innerHTML = originalText;
        loginBtn.disabled = false;
    }, 2000);
}

/**
 * Show login success message
 */
function showLoginSuccess(idMatricula) {
    // Remove existing success message
    const existingMessage = document.querySelector('.login-success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create success message element
    const successElement = document.createElement('div');
    successElement.className = 'login-success-message';
    successElement.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Login realizado com sucesso! Bem-vindo, ID ${idMatricula}.</span>
        <button onclick="this.parentElement.remove()" class="close-success">×</button>
    `;
    
    // Style the success message
    successElement.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: linear-gradient(135deg, var(--light-green), #dcfce7);
        color: var(--dark-green);
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-lg);
        border: 1px solid var(--primary-green);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        z-index: 9999;
        box-shadow: var(--shadow-lg);
        animation: slideInRight 0.3s ease;
    `;
    
    // Add close button styling
    const closeBtn = successElement.querySelector('.close-success');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: var(--dark-green);
        margin-left: 0.5rem;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: var(--transition);
    `;
    
    // Insert into body
    document.body.appendChild(successElement);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        if (successElement.parentElement) {
            successElement.remove();
        }
    }, 5000);
}

/**
 * Initialize additional interactive features
 */
function initializeInteractiveFeatures() {
    // Add click events to transparency cards for future integration
    const transparencyCards = document.querySelectorAll('.transparency-card');
    transparencyCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const cardTitle = this.querySelector('.card-title').textContent;
            console.log(`Clicked on: ${cardTitle}`);
            
            // Placeholder for future functionality
            showComingSoonMessage(cardTitle);
        });
    });
    
    // Add click events to ranking rows
    const supplierRows = document.querySelectorAll('.supplier-row');
    supplierRows.forEach(row => {
        row.addEventListener('click', function() {
            const supplierName = this.querySelector('.supplier-name').textContent;
            console.log(`Clicked on supplier: ${supplierName}`);
            
            // Highlight selected row
            supplierRows.forEach(r => r.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

/**
 * Show coming soon message for placeholder features
 * @param {string} feature - Feature name
 */
function showComingSoonMessage(feature) {
    const message = document.createElement('div');
    message.className = 'coming-soon-toast';
    message.innerHTML = `
        <i class="fas fa-info-circle"></i>
        <span>${feature} - Em breve!</span>
    `;
    
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 3000);
}



/**
 * Initialize real-time dashboard for sustainability metrics
 */
function initializeSustainabilityDashboard() {
    const metricValues = document.querySelectorAll('.metric-value');
    const updateTime = document.querySelector('.update-time');
    
    if (!metricValues.length) return;
    
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        metricValues.forEach(metric => {
            const currentValue = metric.textContent;
            const isPercentage = currentValue.includes('%');
            const isTonnage = currentValue.includes('t');
            
            if (isPercentage) {
                const value = parseInt(currentValue);
                const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
                const newValue = Math.max(0, Math.min(100, value + variation));
                metric.textContent = `${newValue}%`;
            } else if (isTonnage) {
                const value = parseFloat(currentValue.replace('t', '').replace(',', '.'));
                const variation = (Math.random() * 20 - 10); // -10 to +10
                const newValue = Math.max(0, value + variation);
                metric.textContent = `${newValue.toFixed(0).replace('.', ',')}t`;
            }
        });
        
        // Update timestamp
        if (updateTime) {
            const now = new Date();
            const minutes = Math.floor(Math.random() * 5) + 1; // 1-5 minutes ago
            updateTime.textContent = `Atualizado há ${minutes} min`;
        }
    }, 30000); // Update every 30 seconds
    
    // Add click events to metric items for detailed view
    const metricItems = document.querySelectorAll('.metric-item');
    metricItems.forEach(item => {
        item.addEventListener('click', function() {
            const label = this.querySelector('.metric-label').textContent;
            const value = this.querySelector('.metric-value').textContent;
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
            
            console.log(`Metric clicked: ${label} - ${value}`);
            
            // Show detailed info toast
            showMetricDetails(label, value);
        });
    });
}

/**
 * Show detailed metric information
 */
function showMetricDetails(label, value) {
    const toast = document.createElement('div');
    toast.className = 'metric-detail-toast';
    toast.innerHTML = `
        <div class="toast-header">
            <i class="fas fa-chart-line"></i>
            <span>Detalhes da Métrica</span>
        </div>
        <div class="toast-content">
            <strong>${label}</strong><br>
            Valor atual: ${value}<br>
            <small>Clique nas métricas para ver mais detalhes</small>
        </div>
    `;
    
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border: 2px solid var(--primary-green);
        border-radius: var(--border-radius-lg);
        padding: 1.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        min-width: 300px;
        text-align: center;
        animation: modalFadeIn 0.3s ease;
    `;
    
    const header = toast.querySelector('.toast-header');
    header.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
        color: var(--primary-green);
        font-weight: 600;
    `;
    
    document.body.appendChild(toast);
    
    // Close on click outside or after 3 seconds
    const closeToast = () => {
        toast.style.animation = 'modalFadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    };
    
    toast.addEventListener('click', closeToast);
    setTimeout(closeToast, 3000);
}

// Initialize additional features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeInteractiveFeatures();
    initializeSustainabilityDashboard();
});

/**
 * Initialize chart period controls functionality
 */
function initializeChartControls() {
    const periodButtons = document.querySelectorAll('.period-btn');
    
    periodButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            periodButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get period value
            const period = this.getAttribute('data-period');
            
            // Update chart based on period
            updateEmissionsChart(period);
            
            // Update chart title
            updateChartTitle(period);
        });
    });
}

/**
 * Update emissions chart based on selected period
 * @param {string} period - Selected time period (6, 12, or annual)
 */
function updateEmissionsChart(period) {
    const canvas = document.getElementById('emissionsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 400;
    const height = canvas.height = 200;
    
    let months, targets, actual;
    
    // Define data based on period
    switch (period) {
        case '6':
            months = ['Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan'];
            targets = [1300, 1280, 1250, 1220, 1200, 1100];
            actual = [1420, 1380, 1350, 1290, 1247, 1125];
            break;
        case '12':
            months = ['Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan'];
            targets = [1400, 1380, 1360, 1340, 1320, 1300, 1280, 1260, 1240, 1220, 1200, 1100];
            actual = [1520, 1480, 1450, 1420, 1390, 1370, 1380, 1350, 1290, 1247, 1220, 1125];
            break;
        case 'annual':
            months = ['2020', '2021', '2022', '2023', '2024', '2025'];
            targets = [18000, 16500, 15000, 14000, 13500, 13000];
            actual = [19200, 17800, 16400, 15200, 14100, 13500];
            break;
    }
    
    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);
    
    // Chart area
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Find min and max values
    const maxValue = Math.max(...targets, ...actual) * 1.1;
    const minValue = Math.min(...targets, ...actual) * 0.9;
    
    // Draw grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight * i) / 5;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw month labels
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i < months.length; i++) {
        const x = padding + (chartWidth * i) / (months.length - 1);
        ctx.fillText(months[i], x, height - 10);
    }
    
    // Draw target line
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < targets.length; i++) {
        const x = padding + (chartWidth * i) / (targets.length - 1);
        const y = padding + chartHeight - ((targets[i] - minValue) / (maxValue - minValue)) * chartHeight;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // Draw actual emissions line
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < actual.length; i++) {
        const x = padding + (chartWidth * i) / (actual.length - 1);
        const y = padding + chartHeight - ((actual[i] - minValue) / (maxValue - minValue)) * chartHeight;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // Draw data points
    for (let i = 0; i < targets.length; i++) {
        const x = padding + (chartWidth * i) / (targets.length - 1);
        
        // Target points
        const targetY = padding + chartHeight - ((targets[i] - minValue) / (maxValue - minValue)) * chartHeight;
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(x, targetY, 4, 0, 2 * Math.PI);
        ctx.fill();
        
        // Actual points
        const actualY = padding + chartHeight - ((actual[i] - minValue) / (maxValue - minValue)) * chartHeight;
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(x, actualY, 4, 0, 2 * Math.PI);
        ctx.fill();
    }
}

/**
 * Update chart title based on selected period
 * @param {string} period - Selected time period
 */
function updateChartTitle(period) {
    const chartHeader = document.querySelector('.chart-header h3');
    if (!chartHeader) return;
    
    let title;
    switch (period) {
        case '6':
            title = 'Emissões de CO2 - Últimos 6 Meses';
            break;
        case '12':
            title = 'Emissões de CO2 - Últimos 12 Meses';
            break;
        case 'annual':
            title = 'Emissões de CO2 - Visão Anual';
            break;
    }
    
    chartHeader.textContent = title;
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .supplier-row.selected {
        background-color: var(--light-blue) !important;
        border-left: 4px solid var(--primary-blue);
    }
    
    .form-group input.error,
    .form-group textarea.error {
        border-color: #dc2626;
        box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
    }
    
    .nav-link.active {
        color: var(--primary-blue);
        font-weight: 600;
    }
`;

document.head.appendChild(style);

/**
 * Initialize Excel export functionality
 */
function initializeExcelExport() {
    const exportExcelBtn = document.getElementById('exportExcelBtn');
    if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', function() {
            exportMetricsToExcel();
        });
    }
}

/**
 * Export metrics to Excel file
 */
function exportMetricsToExcel() {
    // Show loading state
    const button = document.getElementById('exportExcelBtn');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando Excel...';
    button.disabled = true;
    
    // Create download link for Excel file
    const link = document.createElement('a');
    link.href = 'pdfs/metricas_detalhadas_janeiro_2025.xlsx';
    link.download = 'Iveco_SENAI_Metricas_Detalhadas_Janeiro_2025.xlsx';
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    showToast('Relatório Excel baixado com sucesso!', 'success');
    
    // Reset button state
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles for toast
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Export functions for potential external use
window.IvecoSenai = {
    scrollToSection,
    showSuccessMessage,
    showComingSoonMessage,
    showLoginModal,
    closeLoginModal,
    exportMetricsToExcel
};
