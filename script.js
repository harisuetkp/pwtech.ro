// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 212, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .about-text, .contact-form');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Enhanced cursor trail effect with multiple particles
let mouseX = 0, mouseY = 0;
let trail = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create multiple trail elements for more sophisticated effect
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            const trailElement = document.createElement('div');
            trailElement.style.position = 'fixed';
            trailElement.style.left = mouseX + 'px';
            trailElement.style.top = mouseY + 'px';
            trailElement.style.width = (8 - i * 2) + 'px';
            trailElement.style.height = (8 - i * 2) + 'px';
            trailElement.style.background = `radial-gradient(circle, rgba(${i % 2 === 0 ? '0, 212, 255' : '131, 56, 236'}, ${0.8 - i * 0.2}) 0%, transparent 70%)`;
            trailElement.style.borderRadius = '50%';
            trailElement.style.pointerEvents = 'none';
            trailElement.style.zIndex = '9999';
            trailElement.style.transition = 'all 0.6s ease';
            trailElement.style.boxShadow = `0 0 15px rgba(${i % 2 === 0 ? '0, 212, 255' : '131, 56, 236'}, 0.5)`;
            
            document.body.appendChild(trailElement);
            
            // Animate trail element with random movement
            setTimeout(() => {
                const randomX = (Math.random() - 0.5) * 30;
                const randomY = (Math.random() - 0.5) * 30;
                trailElement.style.transform = `translate(${randomX}px, ${randomY}px) scale(0)`;
                trailElement.style.opacity = '0';
            }, 50);
            
            // Remove trail element after animation
            setTimeout(() => {
                if (trailElement.parentNode) {
                    trailElement.parentNode.removeChild(trailElement);
                }
            }, 600);
        }, i * 50);
    }
});

// Parallax effect for hero elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    const floatingParticles = document.querySelector('.floating-particles');
    
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    if (floatingParticles) {
        floatingParticles.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Enhanced service cards hover effect with 3D transforms
document.querySelectorAll('.service-card').forEach((card, index) => {
    // Add staggered animation delay
    card.style.animationDelay = `${index * 0.2}s`;
    
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-20px) rotateX(10deg) rotateY(10deg) scale(1.05)';
        card.style.boxShadow = '0 30px 80px rgba(0, 212, 255, 0.4)';
        
        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(15deg)';
            icon.style.boxShadow = '0 15px 40px rgba(0, 212, 255, 0.6)';
            icon.style.animationPlayState = 'paused';
        }
        
        // Add glow effect to text
        const title = card.querySelector('h3');
        if (title) {
            title.style.textShadow = '0 0 20px rgba(0, 212, 255, 0.8)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg) scale(1)';
        card.style.boxShadow = 'none';
        
        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.boxShadow = 'none';
            icon.style.animationPlayState = 'running';
        }
        
        // Remove glow effect from text
        const title = card.querySelector('h3');
        if (title) {
            title.style.textShadow = 'none';
        }
    });
});

// Button click animations
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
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
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact form handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const projectType = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !projectType || !message) {
            showNotification('Vă rugăm să completați toate câmpurile.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Vă rugăm să introduceți o adresă de email validă.', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('.btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Se trimite...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Mesajul a fost trimis cu succes! Vă vom contacta în curând.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 212, 255, 0.9)' : 'rgba(255, 0, 110, 0.9)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add magnetic effect to interactive elements
document.querySelectorAll('.btn, .service-card, .nav-link').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.transform = 'scale(1.05)';
        element.style.transition = 'transform 0.3s ease';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'scale(1)';
    });
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize advanced animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Enhanced typing effect with glitch
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriterWithGlitch(heroTitle, originalText, 80);
        }, 1000);
    }
    
    // Add floating animation to tech diagram nodes
    const diagramNodes = document.querySelectorAll('.diagram-node');
    diagramNodes.forEach((node, index) => {
        node.style.animationDelay = `${index * 0.3}s`;
        node.style.animation = 'pulse 2s ease-in-out infinite, nodeFloat 4s ease-in-out infinite';
    });
    
    // Create advanced particle system
    createAdvancedParticleSystem();
    
    // Add text reveal animations
    addTextRevealAnimations();
});

// Enhanced typing effect with glitch
function typeWriterWithGlitch(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            
            // Add random glitch effect
            if (Math.random() < 0.1) {
                element.style.textShadow = '2px 0 #ff006e, -2px 0 #00d4ff';
                setTimeout(() => {
                    element.style.textShadow = 'none';
                }, 100);
            }
            
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Advanced particle system
function createAdvancedParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '-1';
    particleContainer.className = 'advanced-particles';
    
    document.body.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--accent-color)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    particle.style.animation = `particleMove ${Math.random() * 10 + 10}s linear infinite`;
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            createParticle(container);
        }
    }, (Math.random() * 10 + 10) * 1000);
}

// Add CSS for advanced particles
const advancedParticleStyle = document.createElement('style');
advancedParticleStyle.textContent = `
    @keyframes particleMove {
        0% { 
            transform: translateY(100vh) translateX(0px) rotate(0deg);
            opacity: 0;
        }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { 
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes nodeFloat {
        0%, 100% { transform: translateY(0px) scale(1); }
        50% { transform: translateY(-10px) scale(1.1); }
    }
`;
document.head.appendChild(advancedParticleStyle);

// Text reveal animations
function addTextRevealAnimations() {
    const textElements = document.querySelectorAll('h1, h2, h3, p');
    
    textElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Add scroll-triggered animations
const scrollElements = document.querySelectorAll('.service-card, .about-text, .contact-form');

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add('scrolled');
};

const hideScrollElement = (element) => {
    element.classList.remove('scrolled');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// Add CSS for scroll animations
const scrollStyle = document.createElement('style');
scrollStyle.textContent = `
    .service-card, .about-text, .contact-form {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .service-card.scrolled, .about-text.scrolled, .contact-form.scrolled {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(scrollStyle);