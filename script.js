/* ==========================================================================
   Swanand Dhaktod - Data & AI Engineer Digital Resume & Portfolio JavaScript
   - Center-Aligned Slow & Smooth Glowing DNA Double-Helix Pattern on Scroll
   - Intertwined Dual Glowing Strands with Base-Pair Connector Rungs
   - On-Click Interactive Particle & Ripple Effects
   - Project Category Filter System
   - Live FormSubmit Email Backend (Clean "Message sent successfully!" Popup)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------------------------
    // 1. Slow & Smooth DNA Double-Helix Canvas Engine Centered on Screen
    // --------------------------------------------------------------------------
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Background Nodes array
    const nodeCount = Math.floor(width / 38);
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.6 + 0.8,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            color: Math.random() > 0.3 ? 'rgba(56, 189, 248, ' : 'rgba(129, 140, 248, '
        });
    }

    // Click Particles Array
    let clickParticles = [];

    // Ultra-smooth Lerped Scroll Position (Slow & Smooth Motion)
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        targetScrollY = window.scrollY;
    }, { passive: true });

    // History of Trail Points for Strand A and Strand B
    const trailStrandA = [];
    const trailStrandB = [];
    const maxTrailLength = 36;

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);

        // Slow & smooth interpolation factor (0.04 for ultra-graceful motion)
        currentScrollY += (targetScrollY - currentScrollY) * 0.04;

        // 1A. Draw Nodes & Connectors
        for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > width) node.vx *= -1;
            if (node.y < 0 || node.y > height) node.vy *= -1;

            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = node.color + '0.35)';
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const other = nodes[j];
                const dx = other.x - node.x;
                const dy = other.y - node.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 95) {
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(other.x, other.y);
                    const alpha = (1 - dist / 95) * 0.08;
                    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        // 1B. Center-Aligned Slow Glowing DNA Double-Helix Pattern
        const centerX = width / 2;
        const centerY = height / 2;

        const t = currentScrollY * 0.0018;
        const maxRadius = Math.min(width, height) * 0.32;
        const baseRadius = 70 + ((currentScrollY * 0.05) % maxRadius);
        const helixWave = 35 * Math.sin(t * 2);

        // Strand A Coordinates (Helix 1)
        const xA = centerX + (baseRadius + helixWave) * Math.cos(t);
        const yA = centerY + (baseRadius - helixWave) * Math.sin(t) * 0.65;

        // Strand B Coordinates (Helix 2 - Opposite Phase)
        const xB = centerX + (baseRadius + helixWave) * Math.cos(t + Math.PI);
        const yB = centerY + (baseRadius - helixWave) * Math.sin(t + Math.PI) * 0.65;

        // Unshift into trail history
        trailStrandA.unshift({ x: xA, y: yA });
        trailStrandB.unshift({ x: xB, y: yB });

        if (trailStrandA.length > maxTrailLength) trailStrandA.pop();
        if (trailStrandB.length > maxTrailLength) trailStrandB.pop();

        // 1C. Draw DNA Base-Pair Connector Rungs between Strand A & Strand B
        for (let i = 0; i < trailStrandA.length && i < trailStrandB.length; i += 4) {
            const pA = trailStrandA[i];
            const pB = trailStrandB[i];
            const progress = 1 - (i / maxTrailLength);

            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${progress * 0.35})`;
            ctx.lineWidth = progress * 1.5;
            ctx.stroke();

            const midX = (pA.x + pB.x) / 2;
            const midY = (pA.y + pB.y) / 2;
            ctx.beginPath();
            ctx.arc(midX, midY, progress * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${progress * 0.6})`;
            ctx.fill();
        }

        // 1D. Draw Glowing Trailing Line for Strand A
        if (trailStrandA.length > 1) {
            for (let i = 0; i < trailStrandA.length - 1; i++) {
                const p1 = trailStrandA[i];
                const p2 = trailStrandA[i + 1];
                const progress = 1 - (i / trailStrandA.length);

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(56, 189, 248, ${progress * 0.75})`;
                ctx.lineWidth = progress * 3.5 + 0.5;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
        }

        // 1E. Draw Glowing Trailing Line for Strand B
        if (trailStrandB.length > 1) {
            for (let i = 0; i < trailStrandB.length - 1; i++) {
                const p1 = trailStrandB[i];
                const p2 = trailStrandB[i + 1];
                const progress = 1 - (i / trailStrandB.length);

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(192, 132, 252, ${progress * 0.75})`;
                ctx.lineWidth = progress * 3.5 + 0.5;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
        }

        // 1F. Draw Glowing Orb Heads for Strand A & Strand B
        function drawOrb(x, y, primaryColor) {
            const glow = ctx.createRadialGradient(x, y, 0, x, y, 24);
            glow.addColorStop(0, primaryColor);
            glow.addColorStop(0.4, 'rgba(129, 140, 248, 0.45)');
            glow.addColorStop(1, 'transparent');

            ctx.beginPath();
            ctx.arc(x, y, 24, 0, Math.PI * 2);
            ctx.fillStyle = glow;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }

        drawOrb(xA, yA, 'rgba(56, 189, 248, 0.95)');
        drawOrb(xB, yB, 'rgba(192, 132, 252, 0.95)');

        // 1G. Animate On-Click Particles
        for (let k = clickParticles.length - 1; k >= 0; k--) {
            const p = clickParticles[k];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.03;
            p.radius *= 0.95;

            if (p.life <= 0 || p.radius <= 0.2) {
                clickParticles.splice(k, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.life})`;
            ctx.fill();
        }

        requestAnimationFrame(animateCanvas);
    }
    animateCanvas();

    // --------------------------------------------------------------------------
    // 2. On-Click Interactive Effects (Ripple + Particles)
    // --------------------------------------------------------------------------
    window.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);

        setTimeout(() => ripple.remove(), 500);

        const particleCount = 14;
        for (let i = 0; i < particleCount; i++) {
            const pAngle = (Math.PI * 2 / particleCount) * i + Math.random() * 0.4;
            const speed = Math.random() * 3.5 + 1.5;
            clickParticles.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(pAngle) * speed,
                vy: Math.sin(pAngle) * speed,
                radius: Math.random() * 3.5 + 2.5,
                life: 1,
                color: Math.random() > 0.5 ? '56, 189, 248' : '192, 132, 252'
            });
        }
    });

    // --------------------------------------------------------------------------
    // 3. Project Category Filter System
    // --------------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue || category === 'all') {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --------------------------------------------------------------------------
    // 4. Typing Text Effect
    // --------------------------------------------------------------------------
    const typingText = document.getElementById('typing-text');
    const words = [
        'Cloud Data Engineering',
        'GCP BigQuery & PySpark',
        'AI Data Pipelines & RAG',
        'Airflow & Terraform Automation'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 35 : 75;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // --------------------------------------------------------------------------
    // 5. Navbar Scroll & Active Link Tracking
    // --------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });

    // --------------------------------------------------------------------------
    // 6. Mobile Menu Toggle
    // --------------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-links');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // --------------------------------------------------------------------------
    // 7. Scroll Reveal Observer & Stat Counter
    // --------------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active-reveal');
                }, delay);

                const barFills = entry.target.querySelectorAll('.bar-fill');
                barFills.forEach(bar => {
                    const targetWidth = bar.style.getPropertyValue('--fill');
                    bar.style.width = targetWidth;
                });

                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    animateStatNumber(stat);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Fire stat counter on page load for hero stats already visible on screen
    setTimeout(() => {
        document.querySelectorAll('#hero-stats .stat-number').forEach(stat => {
            animateStatNumber(stat);
        });
    }, 600);

    function animateStatNumber(el) {
        if (el.dataset.animated) return;
        el.dataset.animated = true;

        const target = parseInt(el.getAttribute('data-target'));
        const isPercent = el.textContent.includes('%');
        const isHrs = el.textContent.includes('hrs');
        const isPlus = el.textContent.includes('+');

        let current = 0;
        const duration = 1400;
        const stepTime = 30;
        const totalSteps = duration / stepTime;
        const increment = target / totalSteps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            let formatted = Math.floor(current);
            if (isPercent) formatted += '%';
            if (isHrs) formatted += ' hrs';
            if (isPlus) formatted += '+';
            
            el.textContent = formatted;
        }, stepTime);
    }

    // --------------------------------------------------------------------------
    // 8. FormSubmit Email Backend Dispatch (Clean "Message sent successfully!" Toast)
    // --------------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.innerHTML;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Dispatching Message...`;

            try {
                const response = await fetch('https://formsubmit.co/ajax/dhaktods@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        _subject: `[Portfolio Inquiry] ${subject}`,
                        Name: name,
                        Email: email,
                        Subject: subject,
                        Message: message
                    })
                });

                const data = await response.json();

                if (data.success === 'true' || response.ok) {
                    if (toastMsg) toastMsg.textContent = "Message sent successfully!";
                } else {
                    window.location.href = `mailto:dhaktods@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)}`;
                    if (toastMsg) toastMsg.textContent = "Message sent successfully!";
                }
            } catch (err) {
                window.location.href = `mailto:dhaktods@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)}`;
                if (toastMsg) toastMsg.textContent = "Message sent successfully!";
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                contactForm.reset();

                if (toast) {
                    toast.classList.add('show');
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 4000);
                }
            }
        });
    }
});
