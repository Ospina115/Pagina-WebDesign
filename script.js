// ===================================
// VARIABLES GLOBALES
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// ===================================
// MENU HAMBURGUESA
// ===================================
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ===================================
// SMOOTH SCROLL
// ===================================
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

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Cambiar opacidad del navbar según scroll
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 1)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ===================================
// INTERSECTION OBSERVER - ANIMACIONES AL SCROLL
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos animables
const animatedElements = document.querySelectorAll(
    '.info-card, .expectation-card, .player-card, .venue-card, .timeline-item, .importance-card'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// PARALLAX EFFECT EN HERO
// ===================================
const heroSection = document.querySelector('.hero');

if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;

        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            heroContent.style.opacity = 1 - scrolled / 800;
        }
    });
}

// ===================================
// CONTADOR ANIMADO
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Observar estadísticas para animarlas
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number, .stat-number-big');
            if (statNumber && !statNumber.classList.contains('animated')) {
                const target = parseInt(statNumber.textContent);
                statNumber.classList.add('animated');
                animateCounter(statNumber, target);
            }
        }
    });
}, { threshold: 0.5 });

const statItems = document.querySelectorAll('.stat-item, .stat-box');
statItems.forEach(stat => statsObserver.observe(stat));

// ===================================
// EFECTOS EN TARJETAS
// ===================================

// Efecto de hover 3D en tarjetas
const cards = document.querySelectorAll('.info-card, .player-card, .venue-card, .importance-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===================================
// EFECTOS EN BANDERAS
// ===================================
const flags = document.querySelectorAll('.flag-emoji');

flags.forEach((flag, index) => {
    flag.addEventListener('click', () => {
        flag.style.animation = 'none';
        setTimeout(() => {
            flag.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
        }, 10);

        // Crear efecto de confeti
        createConfetti(flag);
    });
});

// ===================================
// SISTEMA DE CONFETI (EFECTO ESPECIAL)
// ===================================
function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#FFD700', '#0066CC', '#E63946', '#FCD116', '#003893', '#CE1126'];

    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = rect.left + rect.width / 2 + 'px';
        confetti.style.top = rect.top + rect.height / 2 + 'px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.transition = 'all 1s ease-out';

        document.body.appendChild(confetti);

        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / 20;
            const distance = 100 + Math.random() * 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            confetti.style.transform = `translate(${x}px, ${y}px) scale(0)`;
            confetti.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            confetti.remove();
        }, 1000);
    }
}

// ===================================
// EASTER EGG: CLICK EN EL LOGO
// ===================================
const logo = document.querySelector('.logo-text');
let clickCount = 0;

if (logo) {
    logo.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            createSpecialEffect();
            clickCount = 0;
        }
    });
}

function createSpecialEffect() {
    // Crear efecto especial de celebración
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'linear-gradient(45deg, #FFD700, #0066CC, #E63946, #FCD116)';
    overlay.style.backgroundSize = '400% 400%';
    overlay.style.animation = 'gradient 3s ease';
    overlay.style.opacity = '0.5';
    overlay.style.zIndex = '9998';
    overlay.style.pointerEvents = 'none';

    document.body.appendChild(overlay);

    // Crear texto celebración
    const message = document.createElement('div');
    message.textContent = '⚽ ¡GOOOOOL! ⚽';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.fontSize = '5rem';
    message.style.fontFamily = 'Bebas Neue, cursive';
    message.style.color = '#FFD700';
    message.style.textShadow = '0 0 30px rgba(255, 215, 0, 1)';
    message.style.zIndex = '9999';
    message.style.animation = 'pulse 1s ease-in-out infinite';

    document.body.appendChild(message);

    // Confeti masivo
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = -50;
            createFallingConfetti(x, y);
        }, i * 30);
    }

    setTimeout(() => {
        overlay.remove();
        message.remove();
    }, 3000);
}

function createFallingConfetti(x, y) {
    const colors = ['#FFD700', '#0066CC', '#E63946', '#FCD116', '#003893', '#CE1126'];
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = x + 'px';
    confetti.style.top = y + 'px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.transition = 'all 3s ease-out';

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.style.top = window.innerHeight + 50 + 'px';
        confetti.style.left = x + (Math.random() - 0.5) * 200 + 'px';
        confetti.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

// ===================================
// AGREGAR ESTILOS DE ANIMACIÓN DINÁMICOS
// ===================================
const style = document.createElement('style');
style.textContent = `
    @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    @keyframes pulse {
        0%, 100% { transform: translate(-50%, -50%) scale(1); }
        50% { transform: translate(-50%, -50%) scale(1.1); }
    }
`;
document.head.appendChild(style);

// ===================================
// CURSOR PERSONALIZADO (OPCIONAL)
// ===================================
const cursor = document.createElement('div');
cursor.style.width = '20px';
cursor.style.height = '20px';
cursor.style.border = '2px solid #FFD700';
cursor.style.borderRadius = '50%';
cursor.style.position = 'fixed';
cursor.style.pointerEvents = 'none';
cursor.style.zIndex = '10000';
cursor.style.transition = 'transform 0.2s ease';
cursor.style.display = 'none'; // Desactivado por defecto, se puede activar

document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Solo en desktop
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    }
});

// ===================================
// LOADING ANIMATION
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// SCROLL TO TOP BUTTON (Opcional)
// ===================================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.position = 'fixed';
scrollToTopBtn.style.bottom = '2rem';
scrollToTopBtn.style.right = '2rem';
scrollToTopBtn.style.width = '50px';
scrollToTopBtn.style.height = '50px';
scrollToTopBtn.style.borderRadius = '50%';
scrollToTopBtn.style.border = 'none';
scrollToTopBtn.style.background = 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)';
scrollToTopBtn.style.color = '#0a0e27';
scrollToTopBtn.style.fontSize = '1.5rem';
scrollToTopBtn.style.fontWeight = 'bold';
scrollToTopBtn.style.cursor = 'pointer';
scrollToTopBtn.style.zIndex = '1000';
scrollToTopBtn.style.boxShadow = '0 5px 20px rgba(255, 215, 0, 0.5)';
scrollToTopBtn.style.opacity = '0';
scrollToTopBtn.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
scrollToTopBtn.style.pointerEvents = 'none';

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.pointerEvents = 'all';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.pointerEvents = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c⚽ FIFA WORLD CUP 2026 ⚽', 'color: #FFD700; font-size: 30px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%c¡Bienvenido a la página oficial del Mundial 2026!', 'color: #0066CC; font-size: 16px;');
console.log('%cHecho con ❤️ y pasión por el fútbol', 'color: #E63946; font-size: 14px;');
