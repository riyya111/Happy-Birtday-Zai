document.addEventListener('DOMContentLoaded', () => {
    createFloatingElements();
    setupCatchButton();
});

// Page Navigation Logic
function nextPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Flip Card Logic
function flipCard(element) {
    element.classList.toggle('is-flipped');
}

// Create Floating Elements (Nailong Theme)
function createFloatingElements() {
    const container = document.getElementById('floating-elements');
    const elementCount = 18;
    const emojis = ['🐉', '🧀', '💛', '🦖', '✨']; // Nailong themed emojis

    for (let i = 0; i < elementCount; i++) {
        const el = document.createElement('div');
        el.classList.add('floating-item');
        
        // Randomly pick an emoji
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Randomize position, size, and animation delay
        const leftPos = Math.random() * 100;
        const size = Math.random() * 1.5 + 0.8; // 0.8 to 2.3 scale
        const delay = Math.random() * 10;
        const duration = Math.random() * 6 + 8; // 8s to 14s

        el.style.left = `${leftPos}vw`;
        el.style.transform = `scale(${size}) rotate(${Math.random() * 40 - 20}deg)`;
        el.style.animationDelay = `${delay}s`;
        el.style.animationDuration = `${duration}s`;

        container.appendChild(el);
    }
}

// Catch Me Button Logic
function setupCatchButton() {
    const btn = document.getElementById('catch-btn');
    const container = document.getElementById('game-container');
    const successMessage = document.getElementById('success-message');
    
    let dodgeCount = 0;
    const maxDodges = 5; // After 5 dodges, make it easier
    
    // Desktop hover
    btn.addEventListener('mouseover', (e) => {
        if (dodgeCount < maxDodges) {
            moveButton(btn, container);
            dodgeCount++;
        } else {
            if (Math.random() > 0.5) {
                moveButton(btn, container);
            }
        }
    });

    // Touch support for mobile
    btn.addEventListener('touchstart', (e) => {
        if (dodgeCount < maxDodges) {
            e.preventDefault();
            moveButton(btn, container);
            dodgeCount++;
        }
    });

    btn.addEventListener('click', () => {
        const intro = document.getElementById('game-intro');
        if (intro) intro.classList.add('hidden');
        container.classList.add('hidden');
        successMessage.classList.remove('hidden');
        createConfettiBurst();
    });
}

function moveButton(btn, container) {
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    // Calculate maximum positions to keep button inside container
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;

    // Generate random coordinates
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Apply new position
    btn.style.position = 'absolute';
    btn.style.left = `${randomX}px`;
    btn.style.top = `${randomY}px`;
    btn.style.transform = 'translate(0, 0)'; 
}

function createConfettiBurst() {
    const container = document.getElementById('game-container').parentElement; // put it in glass panel
    const emojis = ['🐉', '🧀', '🎉', '💛'];
    for (let i = 0; i < 20; i++) {
        const el = document.createElement('div');
        el.classList.add('floating-item');
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.position = 'absolute';
        el.style.left = '50%';
        el.style.top = '50%';
        el.style.fontSize = '24px';
        
        // Random velocity
        const vx = (Math.random() - 0.5) * 20;
        const vy = (Math.random() - 0.5) * 20;
        
        el.style.transition = 'all 1s cubic-bezier(0.1, 0.8, 0.3, 1)';
        el.style.transform = `translate(0, 0) scale(0.5) rotate(0deg)`;
        container.appendChild(el);
        
        // Trigger reflow
        void el.offsetWidth;
        
        // Animate out
        el.style.transform = `translate(${vx * 15}px, ${vy * 15}px) scale(1.5) rotate(${Math.random() * 360}deg)`;
        el.style.opacity = '0';
        
        setTimeout(() => {
            el.remove();
        }, 1000);
    }
}
