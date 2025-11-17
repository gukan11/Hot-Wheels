// ===================================
// Smooth Scroll Animation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Scroll-triggered Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe product cards
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        observer.observe(card);
    });
});

// ===================================
// Card Hover Interactions
// ===================================
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add glowing effect on hover
        const glow = this.querySelector('.card-glow');
        if (glow) {
            glow.style.transition = 'opacity 0.5s ease';
        }
        
        // Add subtle parallax effect
        const image = this.querySelector('.product-image');
        if (image) {
            image.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }
    });

    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `translateY(-15px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
        
        const glow = this.querySelector('.card-glow');
        if (glow) {
            glow.style.opacity = '0';
        }
    });
});

// ===================================
// Button Click Handlers
// ===================================
const productButtons = document.querySelectorAll('.product-btn');

productButtons.forEach((button, index) => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get product info
        const card = this.closest('.product-card');
        const productTitle = card.querySelector('.product-title').textContent;
        const productPrice = card.querySelector('.product-price').textContent;
        
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Button feedback animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Show notification (you can customize this)
        showNotification(`Added ${productTitle} to cart! (${productPrice})`);
        
        // Optional: Add to cart functionality can be implemented here
        console.log(`Added to cart: ${productTitle} - ${productPrice}`);
    });
});

// ===================================
// Notification System
// ===================================
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: rgba(142, 68, 173, 0.95);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        color: white;
        padding: 18px 30px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(142, 68, 173, 0.6);
        z-index: 10000;
        font-weight: 600;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border: 1px solid rgba(255, 255, 255, 0.3);
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    });
    
    // Animate out after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 3000);
}

// ===================================
// Parallax Effect on Scroll
// ===================================
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        const floatingShapes = hero.querySelectorAll('.shape');
        
        if (heroContent) {
            const speed = scrollTop * 0.5;
            heroContent.style.transform = `translateY(${speed}px)`;
            heroContent.style.opacity = 1 - (scrollTop / 600);
        }
        
        floatingShapes.forEach((shape, index) => {
            const speed = (scrollTop * (0.3 + index * 0.1));
            shape.style.transform = `translateY(${speed}px)`;
        });
    }
    
    lastScrollTop = scrollTop;
}, { passive: true });

// ===================================
// Dynamic Background Animation
// ===================================
function updateBackgroundGradient() {
    const body = document.body;
    const time = Date.now() * 0.0001;
    
    const hue1 = (Math.sin(time) * 60 + 270) % 360;
    const hue2 = (Math.sin(time + 2) * 60 + 300) % 360;
    const hue3 = (Math.sin(time + 4) * 60 + 240) % 360;
    
    // Optional: Update gradient colors dynamically
    // This can be enhanced further if needed
}

// Update gradient periodically (optional)
// setInterval(updateBackgroundGradient, 100);

// ===================================
// Hero CTA Animation Enhancement
// ===================================
const heroCTA = document.querySelector('.hero-cta');
if (heroCTA) {
    heroCTA.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        requestAnimationFrame(() => {
            this.style.animation = '';
        });
    });
}

// ===================================
// Product Card Stagger Animation
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
});

// ===================================
// Smooth Page Load
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    requestAnimationFrame(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    });
});

// ===================================
// Mobile Menu Handling (if needed in future)
// ===================================
function handleMobileInteraction() {
    if (window.innerWidth <= 768) {
        // Disable 3D transforms on mobile for better performance
        productCards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                // Simplified interaction for mobile
                this.style.transform = 'translateY(-10px) scale(1.01)';
            }, { passive: true });
        });
    }
}

// Check on load and resize
handleMobileInteraction();
window.addEventListener('resize', handleMobileInteraction, { passive: true });


