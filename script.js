// Theme Toggle
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

toggleSwitch.addEventListener('change', switchTheme, false);

// Scroll Animation observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Unobserve if you only want the animation to happen once
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Background Particles
const particleContainer = document.getElementById('bg-particles');
const icons = [
    'fa-microchip', 'fa-code', 'fa-globe', 'fa-robot', 
    'fa-server', 'fa-laptop-code', 'fa-satellite', 'fa-network-wired',
    'fa-database', 'fa-memory'
];

function createParticle() {
    if (!particleContainer) return;
    const particle = document.createElement('i');
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    
    particle.classList.add('fa-solid', randomIcon, 'icon-particle');
    
    // Randomize properties
    const size = Math.random() * 20 + 15; // 15px to 35px
    const left = Math.random() * 100; // 0% to 100%
    const duration = Math.random() * 15 + 10; // 10s to 25s
    const delay = Math.random() * 5; // 0s to 5s
    
    particle.style.fontSize = `${size}px`;
    particle.style.left = `${left}vw`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    
    particleContainer.appendChild(particle);
    
    // Clean up
    setTimeout(() => {
        particle.remove();
    }, (duration + delay) * 1000);
}

// Create initial batch
for(let i=0; i<20; i++) {
    setTimeout(createParticle, Math.random() * 3000);
}

// Continue generating
setInterval(createParticle, 1500);

// Timeline Card Click Routing
// Only apply click routing if we are on the timeline page
// (We check by looking for .timeline-content)
document.querySelectorAll('.timeline-content').forEach(content => {
    content.style.cursor = 'pointer';
    content.addEventListener('click', () => {
        const timeElement = content.querySelector('time');
        if (timeElement) {
            let id = timeElement.getAttribute('datetime');
            window.location.href = `event.html?id=${id}`;
        }
    });
});
