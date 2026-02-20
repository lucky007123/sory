document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader handling
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                startAnimations();
            }, 1000);
        }, 1500);
    });

    // 2. Scroll Animations
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    function startAnimations() {
        // Trigger first elements
        document.querySelectorAll('.hero .fade-in').forEach(el => el.classList.add('visible'));
        generateFlowers();
    }

    // 2.1 Generate Lily and Sunflowers
    function generateFlowers() {
        const container = document.getElementById('floating-flowers');
        const flowerIcons = ['🌻', '🪷', '🌸', '🌼'];
        
        for (let i = 0; i < 20; i++) {
            const flower = document.createElement('div');
            flower.className = 'flower';
            flower.innerText = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
            flower.style.left = `${Math.random() * 90 + 5}%`; /* Stay within 5-95% range */
            flower.style.animationDelay = `${Math.random() * 10}s`;
            flower.style.fontSize = `${Math.random() * 2 + 1}rem`;
            container.appendChild(flower);
        }
    }

    // 3. Envelope Logic
    const envelope = document.getElementById('envelope');
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
    });

    // 4. "No" Button Logic (The playful part)
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');

    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.zIndex = '9999';
    });

    // 5. "Yes" Button Logic
    yesBtn.addEventListener('click', () => {
        document.getElementById('celebration').style.display = 'flex';
        initConfetti();
        // Specific flower outburst
        generateFlowers(); 
    });

    // 6. Photo Tilt Effect (Subtle) - Disable or soften on mobile touch
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 768) return; // Skip on mobile for better performance
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });

    // 7. Elegant Surprise: Sparkle Effect
    document.addEventListener('mousemove', (e) => {
        createSparkle(e.clientX, e.clientY);
    });

    document.addEventListener('touchstart', (e) => {
        createSparkle(e.touches[0].clientX, e.touches[0].clientY);
    });

    function createSparkle(x, y) {
        if (Math.random() > 0.1) return; // Limit frequency
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// Confetti Logic
function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];

    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 7 + 3,
            speed: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            angle: Math.random() * 6.28
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            p.y += p.speed;
            p.x += Math.sin(p.angle) * 2;
            if (p.y > canvas.height) p.y = -10;
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function closeCelebration() {
    document.getElementById('celebration').style.display = 'none';
}
