/* ==========================================================================
   Muhammad Nihal - Cybersecurity Portfolio JS Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Responsive Mobile Menu
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Navigation Active State Tracking & Smooth Scrolling Indicator
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies the center of the viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // 4. Scroll Reveal Animations
    // We add a reveal class to components we want to fade in and slide up dynamically
    const revealElements = document.querySelectorAll('.about-card, .skill-category-card, .tool-card, .timeline-item, .project-card, .lab-card, .cert-card, .info-card, .contact-form-wrapper');
    
    // Add initial css state for reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before element enters view
        threshold: 0.05
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Contact Form Simulation (Recruiter/Employer friendly feedback)
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show sending state
            formFeedback.className = 'form-feedback';
            formFeedback.innerHTML = `<span style="color: var(--accent-secondary);"><i data-lucide="loader" class="btn-icon-left spinner"></i> Initializing secure handshake & transmitting payload...</span>`;
            if (typeof lucide !== 'undefined') lucide.createIcons();
            
            // Form inputs
            const name = document.getElementById('formName').value;
            const email = document.getElementById('formEmail').value;
            const subject = document.getElementById('formSubject').value;
            const message = document.getElementById('formMessage').value;

            // Simulate server network latency
            setTimeout(() => {
                // Mock success receipt
                const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
                const transactionId = Math.random().toString(16).substring(2, 10).toUpperCase();

                formFeedback.className = 'form-feedback success';
                formFeedback.innerHTML = `
                    <div style="margin-top: 15px; padding: 12px; border: 1px solid var(--accent-primary); border-radius: var(--border-radius); background: rgba(16, 185, 129, 0.05);">
                        <div style="font-weight: 600; color: var(--accent-primary); margin-bottom: 4px;">MESSAGE TRANSMITTED SECURELY</div>
                        <div style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.4; font-family: var(--font-mono);">
                            [STATUS]: 200 OK<br>
                            [TIMESTAMP]: ${timestamp} UTC<br>
                            [TX-ID]: SEC-MSG-${transactionId}<br>
                            [RECEIPT]: Thank you, ${name}. Muhammad Nihal will contact you shortly.
                        </div>
                    </div>
                `;
                
                // Clear form inputs
                contactForm.reset();
            }, 1800);
        });
    }

    // 6. Professional Cybersecurity Canvas Animation (Network node & sweep radar)
    const canvas = document.getElementById('heroCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const wrapper = canvas.parentElement;
        
        let width = 0;
        let height = 0;
        
        // Resize Handler
        const resize = () => {
            width = wrapper.clientWidth;
            height = wrapper.clientHeight;
            canvas.width = width;
            canvas.height = height;
        };
        resize();
        window.addEventListener('resize', resize);
        
        // Settings
        const numNodes = 28;
        const connectionDistance = 90;
        const nodes = [];
        
        // Populate Nodes
        for (let i = 0; i < numNodes; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 2 + 1.5,
                hue: 160, // Green range HSL
                scanned: false,
                scanTime: 0
            });
        }
        
        // Mouse interaction node
        const mouse = { x: null, y: null, active: false };
        wrapper.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.active = true;
        });
        wrapper.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
            mouse.active = false;
        });
        
        // Radar sweeps settings
        let radarAngle = 0;
        const radarSpeed = 0.006;
        
        // Main Animation Loop
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            
            const centerX = width / 2;
            const centerY = height / 2;
            const maxRadarRadius = Math.min(width, height) * 0.45;
            
            // Draw background tech elements (concentric grid rings)
            ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
            ctx.lineWidth = 1;
            for (let r = maxRadarRadius * 0.33; r <= maxRadarRadius; r += maxRadarRadius * 0.33) {
                ctx.beginPath();
                ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
                ctx.stroke();
            }
            
            // Draw axis lines
            ctx.beginPath();
            ctx.moveTo(centerX - maxRadarRadius, centerY);
            ctx.lineTo(centerX + maxRadarRadius, centerY);
            ctx.moveTo(centerX, centerY - maxRadarRadius);
            ctx.lineTo(centerX, centerY + maxRadarRadius);
            ctx.stroke();
            
            // Update & Draw Nodes
            nodes.forEach(node => {
                // Move nodes
                node.x += node.vx;
                node.y += node.vy;
                
                // Boundaries check
                if (node.x < 0 || node.x > width) node.vx *= -1;
                if (node.y < 0 || node.y > height) node.vy *= -1;
                
                // Calculate angle from center to determine radar scanner collision
                const dx = node.x - centerX;
                const dy = node.y - centerY;
                const distToCenter = Math.sqrt(dx * dx + dy * dy);
                
                if (distToCenter <= maxRadarRadius) {
                    let angle = Math.atan2(dy, dx);
                    if (angle < 0) angle += Math.PI * 2;
                    
                    // Difference between current radar sweep angle and node angle
                    let diff = radarAngle - angle;
                    if (diff < 0) diff += Math.PI * 2;
                    
                    // Radar collision detection
                    if (diff < 0.15 && diff > 0) {
                        node.scanned = true;
                        node.scanTime = 40; // Frame duration for highlighted glow
                    }
                }
                
                if (node.scanTime > 0) {
                    node.scanTime--;
                } else {
                    node.scanned = false;
                }
                
                // Draw Node
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.scanned ? node.radius + 1.5 : node.radius, 0, Math.PI * 2);
                
                if (node.scanned) {
                    ctx.fillStyle = 'rgba(14, 165, 233, 0.85)'; // Cyan sweep glow
                    ctx.shadowColor = 'rgba(14, 165, 233, 0.4)';
                    ctx.shadowBlur = 8;
                } else {
                    ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';  // Regular muted green
                    ctx.shadowBlur = 0;
                }
                
                ctx.fill();
                ctx.shadowBlur = 0; // Reset
            });
            
            // Draw connections between close nodes
            ctx.lineWidth = 0.8;
            for (let i = 0; i < numNodes; i++) {
                for (let j = i + 1; j < numNodes; j++) {
                    const n1 = nodes[i];
                    const n2 = nodes[j];
                    
                    const dx = n1.x - n2.x;
                    const dy = n1.y - n2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < connectionDistance) {
                        // Fade line opacity based on distance
                        const alpha = (1 - (dist / connectionDistance)) * 0.15;
                        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
                        ctx.beginPath();
                        ctx.moveTo(n1.x, n1.y);
                        ctx.lineTo(n2.x, n2.y);
                        ctx.stroke();
                    }
                }
            }
            
            // Handle mouse connection
            if (mouse.active && mouse.x !== null && mouse.y !== null) {
                nodes.forEach(node => {
                    const dx = node.x - mouse.x;
                    const dy = node.y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < connectionDistance * 1.2) {
                        const alpha = (1 - (dist / (connectionDistance * 1.2))) * 0.25;
                        ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`; // Blue connection on hover
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                });
            }
            
            // Draw radar sweep line
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(radarAngle);
            
            // Draw sweep wedge gradient
            const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, maxRadarRadius);
            sweepGrad.addColorStop(0, 'rgba(16, 185, 129, 0.15)');
            sweepGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
            
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, maxRadarRadius, -0.2, 0, false);
            ctx.closePath();
            ctx.fillStyle = sweepGrad;
            ctx.fill();
            
            // Draw leading radar edge line
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(maxRadarRadius, 0);
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            ctx.restore();
            
            // Update Sweep Angle
            radarAngle += radarSpeed;
            if (radarAngle >= Math.PI * 2) {
                radarAngle = 0;
            }
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
});
