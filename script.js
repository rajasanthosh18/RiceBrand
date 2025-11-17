// Smooth scrolling and navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove background on scroll
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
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

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes and observe elements
    const animatedElements = document.querySelectorAll([
        '.section-header',
        '.about-text',
        '.about-visual',
        '.product-card',
        '.process-step',
        '.quality-visual',
        '.contact-info',
        '.contact-cta',
        '.brand-values .value'
    ].join(', '));

    animatedElements.forEach((el, index) => {
        // Add different animation classes based on element type and position
        if (el.classList.contains('about-text') || el.classList.contains('contact-info')) {
            el.classList.add('slide-left');
        } else if (el.classList.contains('about-visual') || el.classList.contains('quality-visual')) {
            el.classList.add('slide-right');
        } else {
            el.classList.add('fade-in');
        }
        
        // Add delay for staggered animations
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });

    // Counter animation for stats and metrics
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + (element.dataset.suffix || '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.dataset.suffix || '');
            }
        }
        updateCounter();
    }

    // Observe stats and metrics for counter animation
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const number = entry.target.querySelector('.stat-number, .metric-value');
                if (number) {
                    const target = parseInt(number.textContent);
                    if (!isNaN(target)) {
                        number.textContent = '0';
                        setTimeout(() => {
                            animateCounter(number, target);
                        }, 300);
                    }
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat, .metric').forEach(stat => {
        statsObserver.observe(stat);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const riceAnimation = document.querySelector('.rice-animation');
        
        if (hero && riceAnimation) {
            const rate = scrolled * -0.5;
            riceAnimation.style.transform = `translateY(${rate}px)`;
        }
    });

    // Floating animation for rice grains
    function createFloatingGrains() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        for (let i = 0; i < 10; i++) {
            const grain = document.createElement('div');
            grain.className = 'floating-grain';
            grain.style.cssText = `
                position: absolute;
                width: 4px;
                height: 12px;
                background: rgba(212, 175, 55, 0.3);
                border-radius: 6px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatRandom ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                pointer-events: none;
            `;
            hero.appendChild(grain);
        }
    }

    // Add CSS for floating grains animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatRandom {
            0%, 100% { 
                transform: translateY(0px) translateX(0px) rotate(0deg); 
                opacity: 0.3; 
            }
            25% { 
                transform: translateY(-20px) translateX(10px) rotate(90deg); 
                opacity: 0.6; 
            }
            50% { 
                transform: translateY(-40px) translateX(-5px) rotate(180deg); 
                opacity: 0.4; 
            }
            75% { 
                transform: translateY(-20px) translateX(-10px) rotate(270deg); 
                opacity: 0.7; 
            }
        }
        
        .floating-grain {
            z-index: 1;
        }
    `;
    document.head.appendChild(style);

    // Initialize floating grains
    createFloatingGrains();

    // Product card hover effects
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Button click effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Loading animation for page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Scroll progress indicator
    function createScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    }

    createScrollProgress();

    // Enhanced rice grain animation in hero
    const grains = document.querySelectorAll('.grain');
    grains.forEach((grain, index) => {
        grain.addEventListener('mouseover', function() {
            this.style.animationDuration = '0.5s';
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.background = 'var(--white)';
        });
        
        grain.addEventListener('mouseleave', function() {
            this.style.animationDuration = '3s';
            this.style.transform = '';
            this.style.background = 'var(--accent-color)';
        });
    });

    // Typewriter effect for hero title (alternative animation)
    function typewriterEffect() {
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            const text = line.textContent;
            line.textContent = '';
            line.style.borderRight = '2px solid var(--primary-color)';
            
            setTimeout(() => {
                let i = 0;
                const timer = setInterval(() => {
                    if (i < text.length) {
                        line.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(timer);
                        if (index === titleLines.length - 1) {
                            titleLines.forEach(l => l.style.borderRight = 'none');
                        }
                    }
                }, 100);
            }, index * 800);
        });
    }

    // Uncomment to use typewriter effect instead of slide up
    // typewriterEffect();

    // Easter egg - Konami code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.toString() === konamiSequence.toString()) {
            // Easter egg activated
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 5000);
            
            // Show fun message
            const message = document.createElement('div');
            message.textContent = '🌾 VKR Rice - You found the secret! 🌾';
            message.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--primary-color);
                color: white;
                padding: 20px;
                border-radius: 15px;
                z-index: 10000;
                font-weight: bold;
                box-shadow: var(--shadow-heavy);
            `;
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.remove();
            }, 3000);
        }
    });

    console.log('🌾 VKR Rice Website - Excellence in Every Grain 🌾');
    console.log('Built with love for premium rice experiences');
});

// Performance optimization
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker would be registered here in production
        console.log('Service Worker support detected');
    });
}

// Preload critical resources
function preloadResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = resource;
        document.head.appendChild(link);
    });
}

preloadResources();