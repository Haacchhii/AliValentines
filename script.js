// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const cardContainer = document.getElementById('cardContainer');
    const openCardBtn = document.getElementById('openCardBtn');
    const cardFront = document.querySelector('.card-front');
    const cardInside = document.getElementById('cardInside');
    const heartsContainer = document.getElementById('heartsContainer');

    // Slideshow elements
    const monthSlideshow = document.getElementById('monthSlideshow');
    const nextMonthBtn = document.getElementById('nextMonthBtn');
    const prevMonthBtn = document.getElementById('prevMonthBtn');
    const slides = document.querySelectorAll('.month-slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    const progressBar = document.getElementById('progressBar');

    // Letter & valentine elements
    const letterSection = document.getElementById('letterSection');
    const valentineAskBtn = document.getElementById('valentineAskBtn');
    const valentineOverlay = document.getElementById('valentineOverlay');
    const valentineYesBtn = document.getElementById('valentineYesBtn');
    const valentineNoBtn = document.getElementById('valentineNoBtn');
    const celebrationOverlay = document.getElementById('celebrationOverlay');

    // Create floating hearts
    createFloatingHearts();

    // Envelope click event - opens to reveal card front
    envelopeWrapper.addEventListener('click', function() {
        envelopeWrapper.classList.add('hidden');
        setTimeout(() => {
            cardContainer.classList.add('visible');
            document.body.style.overflow = 'auto';
        }, 300);
        createHeartBurst();
    });

    // Open card button - reveals the month slideshow
    openCardBtn.addEventListener('click', function() {
        cardFront.style.display = 'none';
        cardInside.classList.add('visible');
        createHeartBurst();
    });

    // Helper to update slideshow UI state
    function updateSlideshowUI() {
        // Update progress bar
        if (progressBar) {
            const progress = ((currentSlide + 1) / totalSlides) * 100;
            progressBar.style.width = Math.min(progress, 100) + '%';
        }
        // Show/hide back button
        if (prevMonthBtn) {
            prevMonthBtn.style.display = currentSlide > 0 ? 'inline-block' : 'none';
        }
        // Update next button text
        if (currentSlide === totalSlides - 1) {
            nextMonthBtn.textContent = 'Read My Letter 💌';
        } else {
            nextMonthBtn.textContent = 'Next Month →';
        }
    }

    // Next month button - advance through the slideshow
    nextMonthBtn.addEventListener('click', function() {
        // Hide current slide
        slides[currentSlide].classList.remove('active');
        slides[currentSlide].classList.add('exiting');

        currentSlide++;

        if (currentSlide < totalSlides) {
            // Show next slide
            setTimeout(() => {
                slides[currentSlide - 1].classList.remove('exiting');
                slides[currentSlide].classList.add('active');
                createHeartBurst();
                updateSlideshowUI();
            }, 300);
        } else {
            // Slideshow finished — show the love letter
            setTimeout(() => {
                monthSlideshow.style.display = 'none';
                letterSection.style.display = 'block';
                letterSection.classList.add('fade-in');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                createHeartBurst();
            }, 300);
        }
    });

    // Previous month button - go back in the slideshow
    prevMonthBtn.addEventListener('click', function() {
        if (currentSlide <= 0) return;

        // Exit current slide with animation
        slides[currentSlide].classList.remove('active');
        slides[currentSlide].classList.add('exiting');

        currentSlide--;

        setTimeout(() => {
            slides[currentSlide + 1].classList.remove('exiting');
            slides[currentSlide].classList.add('active');
            updateSlideshowUI();
        }, 300);
    });

    // "One more thing" button — show the valentine question
    valentineAskBtn.addEventListener('click', function() {
        valentineOverlay.classList.add('visible');
        createFireworks(valentineOverlay);
    });

    // YES button
    valentineYesBtn.addEventListener('click', function() {
        valentineOverlay.classList.remove('visible');
        celebrationOverlay.classList.add('visible');
        createCelebration();
    });

    // NO button — runs away from the cursor!
    valentineNoBtn.addEventListener('click', function() {
        moveNoButton();
    });

    valentineNoBtn.addEventListener('mouseenter', function() {
        moveNoButton();
    });

    valentineNoBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        moveNoButton();
    });

    function moveNoButton() {
        const btnRect = valentineNoBtn.getBoundingClientRect();
        
        // Random position within the viewport
        const maxX = window.innerWidth - btnRect.width - 20;
        const maxY = window.innerHeight - btnRect.height - 20;
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        
        valentineNoBtn.style.position = 'fixed';
        valentineNoBtn.style.left = newX + 'px';
        valentineNoBtn.style.top = newY + 'px';
        valentineNoBtn.style.zIndex = '10001';
        
        // Change text after each dodge
        const noTexts = [
            "No 😢", "Are you sure? 🥺", "Think again! 💕", 
            "Please? 🥹", "Don't do this 😭", "Wrong button! 💗",
            "Try again 😏", "Nope, click Yes! 💖", "You can't! 🤭"
        ];
        valentineNoBtn.textContent = noTexts[Math.floor(Math.random() * noTexts.length)];
    }

    // ===== Celebration after saying YES =====
    function createCelebration() {
        const container = document.getElementById('celebrationHearts');
        const emojis = ['❤️', '💕', '💗', '💖', '💝', '🎉', '✨', '🌹', '💐', '🥰'];

        // Continuous hearts & confetti
        let count = 0;
        const interval = setInterval(() => {
            for (let i = 0; i < 3; i++) {
                const el = document.createElement('div');
                el.className = 'celebration-particle';
                el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                el.style.left = Math.random() * 100 + 'vw';
                el.style.fontSize = (Math.random() * 30 + 20) + 'px';
                el.style.animationDuration = (Math.random() * 3 + 3) + 's';
                el.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(el);

                setTimeout(() => {
                    if (el.parentNode) el.remove();
                }, 6000);
            }
            count++;
            if (count > 40) clearInterval(interval);
        }, 200);

        createFireworks(celebrationOverlay);
        setTimeout(() => createFireworks(celebrationOverlay), 1000);
        setTimeout(() => createFireworks(celebrationOverlay), 2000);
    }

    // ===== Utility Functions =====

    function createFloatingHearts() {
        const hearts = ['❤️', '💕', '💗', '💖', '💝', '💘', '💓', '💞'];
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createHeart(hearts), i * 500);
        }
        setInterval(() => createHeart(hearts), 800);
    }

    function createHeart(hearts) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heartsContainer.appendChild(heart);
        setTimeout(() => { if (heart.parentNode) heart.remove(); }, 12000);
    }

    function createHeartBurst() {
        const hearts = ['❤️', '💕', '💗', '💖', '💝'];
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = (40 + Math.random() * 20) + 'vw';
                heart.style.top = '50vh';
                heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
                heart.style.animation = 'none';
                heart.style.transition = 'all 1.5s ease-out';
                heartsContainer.appendChild(heart);

                requestAnimationFrame(() => {
                    const angle = (Math.random() - 0.5) * Math.PI;
                    const distance = Math.random() * 200 + 100;
                    heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 100}px) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = '0';
                });

                setTimeout(() => { if (heart.parentNode) heart.remove(); }, 1500);
            }, i * 50);
        }
    }

    function createFireworks(container) {
        const colors = ['#ff6b9d', '#ff8fab', '#ffb6c1', '#ff4081', '#ff69b4'];
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '10px';
                particle.style.height = '10px';
                particle.style.borderRadius = '50%';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.left = '50%';
                particle.style.top = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.transition = 'all 1s ease-out';
                particle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
                container.appendChild(particle);

                requestAnimationFrame(() => {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * 300 + 100;
                    particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                    particle.style.opacity = '0';
                });

                setTimeout(() => { if (particle.parentNode) particle.remove(); }, 1000);
            }, i * 30);
        }
    }

    // Add sparkle effect on mouse/touch
    document.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.92) {
            createSparkle(e.clientX, e.clientY);
        }
    });

    document.addEventListener('touchmove', function(e) {
        if (Math.random() > 0.85 && e.touches[0]) {
            createSparkle(e.touches[0].clientX, e.touches[0].clientY);
        }
    });

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = '20px';
        sparkle.style.zIndex = '9999';
        sparkle.style.transition = 'all 0.5s ease-out';
        document.body.appendChild(sparkle);

        requestAnimationFrame(() => {
            sparkle.style.transform = 'translateY(-30px) scale(0)';
            sparkle.style.opacity = '0';
        });

        setTimeout(() => { if (sparkle.parentNode) sparkle.remove(); }, 500);
    }

    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !envelopeWrapper.classList.contains('hidden')) {
            envelopeWrapper.click();
        }
    });
});
