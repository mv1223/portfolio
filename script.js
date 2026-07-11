document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // STICKY NAVBAR SCROLL ACTION
    // ==========================================
    const header = document.querySelector('.nav-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on startup

    // ==========================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item, .btn-nav');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Toggle body scrolling when menu is active
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when a link is clicked
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ==========================================
    // ANIMATED TYPEWRITER EFFECT
    // ==========================================
    const typingTextElement = document.querySelector('.typing-text');
    if (typingTextElement) {
        const words = JSON.parse(typingTextElement.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 120; // Default typing speed

        const typeEffect = () => {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Delete characters
                typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                delay = 60; // Faster deleting speed
            } else {
                // Type characters
                typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                delay = 120; // Standard typing speed
            }

            // Word completed, pause before deleting
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                delay = 2000; // Pause at end of word
            } 
            // Word deleted, move to the next word
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 500; // Small pause before typing next word
            }

            setTimeout(typeEffect, delay);
        };

        // Start typewriter
        setTimeout(typeEffect, 1000);
    }

    // ==========================================
    // INTERACTIVE PROJECT FILTERS
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from other buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const filterCategory = button.getAttribute('data-filter');
                
                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    // Smooth transition layout
                    if (filterCategory === 'all' || cardCategory === filterCategory) {
                        card.style.display = 'flex';
                        // Small timeout to allow browser to trigger CSS transition
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px) scale(0.95)';
                        // Wait for transition to complete before setting display none
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 350);
                    }
                });
            });
        });
    }

    // ==========================================
    // SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================
    const revealElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once element is visible
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null, // Viewport
            threshold: 0.1, // Trigger when 10% of element is in view
            rootMargin: '0px 0px -50px 0px' // Adjust scroll trigger point slightly upwards
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('visible');
        });
    }
});
