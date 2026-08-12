/* ============================================
   AETHER — Interactive Behaviors
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // ============================================
    // Preloader
    // ============================================
    const preloader = document.getElementById('preloader');
    
    function hidePreloader() {
        if (!preloader) return;
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
            initHeroAnimations();
        }, 800);
    }

    // Hide preloader when page is fully loaded
    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader);
        // Fallback: hide after 3 seconds max
        setTimeout(hidePreloader, 3000);
    }

    // ============================================
    // Navbar Scroll Behavior
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Check on load

    // ============================================
    // Mobile Menu
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        const isOpen = navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function closeMobileMenu() {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ============================================
    // Smooth Scroll (with navbar offset)
    // ============================================
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    const navbarHeight = navbar ? navbar.offsetHeight : 80;

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Hero Entrance Animations
    // ============================================
    function initHeroAnimations() {
        const heroElements = document.querySelectorAll('[data-animate="hero"]');
        
        gsap.to(heroElements, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2
        });
    }

    // ============================================
    // Scroll-Triggered Section Animations
    // ============================================
    const animatedSections = document.querySelectorAll('[data-animate="section"]');
    
    animatedSections.forEach(section => {
        gsap.fromTo(section, 
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // ============================================
    // Service Cards Stagger
    // ============================================
    const serviceCards = document.querySelectorAll('#services [data-animate="card"]');
    
    gsap.fromTo(serviceCards,
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#services',
                start: 'top 75%'
            }
        }
    );

    // ============================================
    // Process Steps Stagger
    // ============================================
    const processSteps = document.querySelectorAll('.process-step[data-animate="step"]');
    
    gsap.fromTo(processSteps,
        { opacity: 0, x: -30 },
        {
            opacity: 1,
            x: 0,
            duration: 0.7,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#process',
                start: 'top 70%'
            }
        }
    );

    // Animate process line
    const processLine = document.querySelector('.process-line');
    if (processLine) {
        gsap.fromTo(processLine,
            { scaleY: 0, transformOrigin: 'top' },
            {
                scaleY: 1,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '#process',
                    start: 'top 70%'
                }
            }
        );
    }

    // ============================================
    // Showcase Items Stagger
    // ============================================
    const showcaseItems = document.querySelectorAll('.showcase-item[data-animate="showcase"]');
    
    gsap.fromTo(showcaseItems,
        { opacity: 0, scale: 0.95 },
        {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#showcase',
                start: 'top 75%'
            }
        }
    );

    // ============================================
    // Statistics Counter Animation
    // ============================================
    const statItems = document.querySelectorAll('.stat-item[data-animate="stat"]');
    
    statItems.forEach(item => {
        const numberEl = item.querySelector('.stat-number');
        if (!numberEl) return;
        
        const target = parseInt(numberEl.dataset.target);
        const suffix = numberEl.dataset.suffix || '';
        
        gsap.fromTo(item,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    onEnter: () => animateCounter(numberEl, target, suffix)
                }
            }
        );
    });

    function animateCounter(el, target, suffix) {
        const duration = 2000;
        const startTime = performance.now();
        const startValue = 0;
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out quart
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(startValue + (target - startValue) * eased);
            
            el.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ============================================
    // Testimonial Cards Stagger
    // ============================================
    const testimonialCards = document.querySelectorAll('#testimonials [data-animate="card"]');
    
    gsap.fromTo(testimonialCards,
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#testimonials',
                start: 'top 75%'
            }
        }
    );

    // ============================================
    // Pricing Cards Stagger
    // ============================================
    const pricingCards = document.querySelectorAll('#pricing [data-animate="card"]');
    
    gsap.fromTo(pricingCards,
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#pricing',
                start: 'top 75%'
            }
        }
    );

    // ============================================
    // FAQ Accordion Enhancements
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const summary = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (summary && answer) {
            // Set initial state for animation
            answer.style.overflow = 'hidden';
            
            summary.addEventListener('click', (e) => {
                e.preventDefault();
                const isOpen = item.hasAttribute('open');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.hasAttribute('open')) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        closeFaqItem(otherItem, otherAnswer);
                    }
                });
                
                if (isOpen) {
                    closeFaqItem(item, answer);
                } else {
                    openFaqItem(item, answer);
                }
            });
        }
    });

    function openFaqItem(item, answer) {
        item.setAttribute('open', '');
        const height = answer.scrollHeight;
        
        gsap.fromTo(answer,
            { height: 0, opacity: 0 },
            { height: height, opacity: 1, duration: 0.4, ease: 'power2.out' }
        );
    }

    function closeFaqItem(item, answer) {
        gsap.to(answer, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                item.removeAttribute('open');
                answer.style.height = '';
            }
        });
    }

    // ============================================
    // Contact Form Handling
    // ============================================
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const action = contactForm.getAttribute('action');
            
            // Check if using placeholder endpoint
            if (action.includes('PLACEHOLDER_ENDPOINT')) {
                e.preventDefault();
                showFormMessage(contactForm, 'Please replace the Formspree placeholder endpoint before launching.', 'warning');
                return;
            }
            
            // Normal submission — let Formspree handle it
            // But show a loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Formspree will redirect or handle the response
            // Reset button after a delay (in case of redirect failure)
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 5000);
        });
    }

    function showFormMessage(form, message, type) {
        // Remove existing messages
        const existing = form.querySelector('.form-message');
        if (existing) existing.remove();
        
        const msgEl = document.createElement('p');
        msgEl.className = `form-message form-message-${type}`;
        msgEl.textContent = message;
        msgEl.style.cssText = `
            text-align: center;
            padding: 1rem;
            margin-top: 1rem;
            border-radius: var(--radius-md);
            font-size: 0.875rem;
            background: ${type === 'warning' ? 'rgba(201, 169, 110, 0.1)' : 'rgba(100, 200, 100, 0.1)'};
            color: ${type === 'warning' ? 'var(--accent)' : '#64c864'};
            border: 1px solid ${type === 'warning' ? 'var(--accent)' : '#64c864'};
        `;
        
        form.appendChild(msgEl);
        
        setTimeout(() => {
            msgEl.remove();
        }, 5000);
    }

    // ============================================
    // Parallax Effects (subtle)
    // ============================================
    const heroGradients = document.querySelectorAll('.hero-gradient');
    
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            
            heroGradients.forEach((gradient, index) => {
                const speed = 0.1 + (index * 0.05);
                gradient.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }, { passive: true });
    }

    // ============================================
    // Philosophy Section Parallax
    // ============================================
    const philosophySection = document.querySelector('.philosophy');
    if (philosophySection) {
        gsap.to('.philosophy-text', {
            y: -30,
            ease: 'none',
            scrollTrigger: {
                trigger: philosophySection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // ============================================
    // Navbar Link Active State on Scroll
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function updateActiveNavLink() {
        const scrollPos = window.pageYOffset + navbarHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });

    // ============================================
    // Login Button Alert (placeholder)
    // ============================================
    const loginBtn = document.querySelector('.nav-link-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            // Only if it's the placeholder
            if (loginBtn.getAttribute('href') === '/login') {
                // Let it navigate to the placeholder, but we could also show a toast
                // For now, we let the navigation happen as requested
            }
        });
    }

    // ============================================
    // Initialize
    // ============================================
    console.log('%c AETHER ', 'background: #C9A96E; color: #0A0A0A; font-size: 20px; font-weight: bold; padding: 8px 16px; border-radius: 4px;', 'AI-Powered Creative Studio');
});