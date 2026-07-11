document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor Logic ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 768 && cursor && follower) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Immediate cursor update
            if (cursor) {
                cursor.style.left = mouseX + 'px';
                cursor.style.top = mouseY + 'px';
            }
        });
        
        // Smooth follower animation
        function animateFollower() {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            
            if (follower) {
                follower.style.left = followerX + 'px';
                follower.style.top = followerY + 'px';
            }
            
            requestAnimationFrame(animateFollower);
        }
        animateFollower();
        
        // Magnetic elements & Hover effects
        const magnetics = document.querySelectorAll('.magnetic');
        
        magnetics.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(0.4)';
                if (follower) {
                    follower.style.transform = 'translate(-50%, -50%) scale(1.8)';
                    follower.style.borderColor = 'var(--accent-secondary)';
                    follower.style.backgroundColor = 'rgba(34, 211, 238, 0.1)';
                }
            });
            
            elem.addEventListener('mouseleave', () => {
                if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                if (follower) {
                    follower.style.transform = 'translate(-50%, -50%) scale(1)';
                    follower.style.borderColor = 'rgba(167, 139, 250, 0.3)';
                    follower.style.backgroundColor = 'transparent';
                }
                
                // Reset magnetic translation
                elem.style.transform = '';
            });
            
            // Magnetic Pull effect
            elem.addEventListener('mousemove', (e) => {
                const rect = elem.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Subtle movement
                elem.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            });
        });
    }

    // --- Scroll Reveal Animation ---
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // --- Navbar Blur Effect on Scroll ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.style.padding = '16px 0';
                navbar.classList.add('glass');
            } else {
                navbar.style.padding = '24px 0';
                navbar.classList.remove('glass');
            }
        });
        
        // Trigger scroll event on load to set initial state
        window.dispatchEvent(new Event('scroll'));
    }

    // --- Dynamic Gradient Mouse Tracking ---
    const heroSection = document.querySelector('.hero-section');
    const shape1 = document.querySelector('.shape-1');
    const shape2 = document.querySelector('.shape-2');
    const shape3 = document.querySelector('.shape-3');

    if (heroSection && window.innerWidth > 768) {
        let shape1X = 0, shape1Y = 0;
        let shape2X = 0, shape2Y = 0;
        let shape3X = 0, shape3Y = 0;
        
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            shape1X += (x * 40 - shape1X) * 0.08;
            shape1Y += (y * 40 - shape1Y) * 0.08;
            
            shape2X += (x * -50 - shape2X) * 0.06;
            shape2Y += (y * -50 - shape2Y) * 0.06;
            
            shape3X += (x * 30 - shape3X) * 0.1;
            shape3Y += (y * -30 - shape3Y) * 0.1;
        });
        
        function animateShapes() {
            if (shape1) {
                shape1.style.transform = `translate(${shape1X}px, ${shape1Y}px)`;
            }
            if (shape2) {
                shape2.style.transform = `translate(${shape2X}px, ${shape2Y}px)`;
            }
            if (shape3) {
                shape3.style.transform = `translate(-50%, -50%) translate(${shape3X}px, ${shape3Y}px)`;
            }
            requestAnimationFrame(animateShapes);
        }
        animateShapes();
    }
    
    // --- Smooth scroll for nav links ---
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

});