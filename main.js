// 365threesixfive - Main Script

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Initialize Lucide Icons
    lucide.createIcons();

    // 3. Hero Bokeh Effect Generation
    const bokehContainer = document.getElementById('bokeh-container');
    if (bokehContainer) {
        for (let i = 0; i < 15; i++) {
            const circle = document.createElement('div');
            circle.className = 'bokeh-circle';
            
            const size = Math.random() * 300 + 100;
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 20 + 10;

            circle.style.width = `${size}px`;
            circle.style.height = `${size}px`;
            circle.style.top = `${top}%`;
            circle.style.left = `${left}%`;
            circle.style.animationDelay = `${delay}s`;
            circle.style.animationDuration = `${duration}s`;
            
            bokehContainer.appendChild(circle);
        }
    }

    // 4. GSAP Hero Animations
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline();

    tl.to('.loader-logo', { opacity: 1, duration: 0.5 })
      .to('#loader', { y: '-100%', duration: 0.8, delay: 1, ease: 'power4.inOut' })
      .to('.hero-bg', { scale: 1, duration: 3, ease: 'power2.out' }, '-=0.2') // Cinematic zoom out
      .from('.reveal-text', { 
          y: 30, 
          opacity: 0, 
          filter: 'blur(10px)',
          duration: 1.5, 
          stagger: 0.2, 
          ease: 'power3.out' 
      }, '-=2.5')
      .from('#header', { y: -50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=1')
      .call(() => {
          document.body.classList.remove('loading');
      });


    // 5. Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 6. 365 Animated Concept (Ticking Clock/Number)
    const clockElement = document.getElementById('clock-365');
    if (clockElement) {
        const updateClock = () => {
            const now = new Date();
            const start = new Date(now.getFullYear(), 0, 0);
            const diff = now - start;
            const oneDay = 1000 * 60 * 60 * 24;
            const dayOfYear = Math.floor(diff / oneDay);
            
            const hours = String(now.getHours()).padStart(2, '0');
            const mins = String(now.getMinutes()).padStart(2, '0');
            const secs = String(now.getSeconds()).padStart(2, '0');

            clockElement.innerHTML = `
                <div style="font-family: 'Montserrat', sans-serif; font-size: 0.7rem; letter-spacing: 2px; color: #D4AF37;">
                    DAY ${dayOfYear} / 365 <span style="margin-left: 10px; color: #FFF; opacity: 0.5;">${hours}:${mins}:${secs}</span>
                </div>
            `;
        };
        
        setInterval(updateClock, 1000);
        updateClock();
    }

    // 7. Sticky Header Logic
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
        } else {
            header.style.padding = '20px 0';
        }
    });

    // 8. Cinematic Mobile Menu Logic
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = (isOpen) => {
        if (isOpen) {
            mobileMenu.classList.add('active');
            lenis.stop(); // Stop scrolling
            
            gsap.fromTo('.menu-link', 
                { y: 50, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );
        } else {
            mobileMenu.classList.remove('active');
            lenis.start(); // Resume scrolling
        }
    };

    if (menuOpen) menuOpen.addEventListener('click', () => toggleMenu(true));
    if (menuClose) menuClose.addEventListener('click', () => toggleMenu(false));
    
    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });


    // 9. Buttery Smooth Story Scroll Animation (Fade Style)
    const storyImages = document.querySelectorAll('.story-img');
    const storyTexts = document.querySelectorAll('.story-text');
    const cinemaBars = document.querySelectorAll('.cinema-bar');

    const storyTL = gsap.timeline({
        scrollTrigger: {
            trigger: '#story-scroll',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2, // Extra smooth scrub
            pin: '.story-container',
        }
    });

    // Elegant Cinema Bars expansion
    storyTL.to(cinemaBars, { height: '12vh', duration: 1, ease: 'power2.inOut' }, 0);

    // Initial states: Clean and stable
    gsap.set(storyImages[0], { opacity: 1, scale: 1 });
    gsap.set(storyTexts[0], { opacity: 1, y: 0 });

    storyTexts.forEach((text, index) => {
        const frameLabel = `frame-${index}`;
        
        if (index > 0) {
            // Buttery Cross-fade for images
            storyTL.to(storyImages[index], { 
                opacity: 1, 
                scale: 1.05, 
                duration: 2, 
                ease: 'sine.inOut' 
            }, frameLabel);
            
            storyTL.to(storyImages[index-1], { 
                opacity: 0, 
                scale: 1.1, 
                duration: 2, 
                ease: 'sine.inOut' 
            }, frameLabel);
            
            // Subtle, soft text fade-in
            storyTL.fromTo(text, 
                { opacity: 0, y: 30, filter: 'blur(10px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }, 
                frameLabel
            );
        }

        // Soft text fade-out
        if (index < storyTexts.length - 1) {
            storyTL.to(text, { 
                opacity: 0, 
                y: -30, 
                filter: 'blur(10px)',
                duration: 1.5,
                ease: 'power2.in'
            }, `frame-${index}+=2`);
        }
    });

    // Close Cinema Bars
    storyTL.to(cinemaBars, { height: '0vh', duration: 1, ease: 'power2.inOut' });



    // 10. Buttery Featured Work Animation (GSAP)
    gsap.from('.reveal-buttery', {
        scrollTrigger: {
            trigger: '.masonry-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 100,
        opacity: 0,
        scale: 0.9,
        rotationX: 15,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power4.out',
        clearProps: 'all'
    });

    // 11. Portfolio Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const gridItems = document.querySelectorAll('.grid-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Animate items out
            gsap.to('.grid-item', {
                scale: 0.8,
                opacity: 0,
                duration: 0.4,
                stagger: 0.05,
                onComplete: () => {
                    gridItems.forEach(item => {
                        const category = item.getAttribute('data-category');
                        if (filter === 'all' || category === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });

                    // Refresh ScrollTrigger
                    ScrollTrigger.refresh();

                    // Animate items back in (Buttery)
                    gsap.fromTo('.grid-item:not([style*="display: none"])', 
                        { scale: 0.9, opacity: 0, y: 50 },
                        { 
                            scale: 1, 
                            opacity: 1, 
                            y: 0, 
                            duration: 0.8, 
                            stagger: 0.1, 
                            ease: 'power3.out' 
                        }
                    );
                }
            });
        });
    });

    // 12. Lightbox Gallery Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxGrid = document.getElementById('lightbox-grid');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryTriggers = document.querySelectorAll('.gallery-trigger');

    // 13. Cinematic Full-Screen View Logic
    const fullview = document.getElementById('fullview');
    const fullviewImg = document.getElementById('fullview-img');
    const fullviewClose = document.querySelector('.fullview-close');

    const openFullview = (src) => {
        fullviewImg.src = src;
        fullview.classList.add('active');
    };

    const closeFullview = () => {
        fullview.classList.remove('active');
    };

    if (fullviewClose) fullviewClose.addEventListener('click', closeFullview);
    if (fullview) fullview.addEventListener('click', (e) => {
        if (e.target === fullview) closeFullview();
    });

    galleryTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const images = JSON.parse(trigger.getAttribute('data-gallery'));
            lightboxGrid.innerHTML = '';

            images.forEach(src => {
                const img = document.createElement('img');
                img.src = src;
                img.className = 'lightbox-img';
                img.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openFullview(src);
                });
                lightboxGrid.appendChild(img);
            });

            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';

            gsap.from('.lightbox-img', {
                y: 60,
                opacity: 0,
                scale: 0.8,
                rotationX: 10,
                duration: 1.2,
                stagger: 0.08,
                ease: 'power4.out',
                clearProps: 'all'
            });
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // 14. Hyperrealistic Interactive Effects (Magnetic & Tilt)
    const isMobile = window.innerWidth < 768;
    const hero = document.getElementById('hero');
    const heroBg = document.querySelector('.hero-bg');
    const heroContent = document.querySelector('.hero-content');
    const magneticBtns = document.querySelectorAll('.btn');

    if (hero && !isMobile) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            // Normalize coordinates (-1 to 1)
            const x = (clientX / innerWidth - 0.5) * 2;
            const y = (clientY / innerHeight - 0.5) * 2;

            // Hyperrealistic Tilt for Content
            gsap.to(heroContent, {
                rotateY: x * 5,
                rotateX: -y * 5,
                x: x * 20,
                y: y * 20,
                duration: 1.2,
                ease: 'power2.out'
            });

            // Parallax for Background
            gsap.to(heroBg, {
                x: -x * 30,
                y: -y * 30,
                scale: 1.05,
                duration: 1.5,
                ease: 'power2.out'
            });
        });
    }

    // Magnetic Buttons
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            if (isMobile) return;
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.35,
                y: y * 0.35,
                scale: 1.1,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: 'elastic.out(1, 0.4)'
            });
    });
    });

    // 15. Google Form Submission (AJAX)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            // Submit to Google Forms using fetch with no-cors mode
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                mode: 'no-cors'
            }).then(() => {
                formStatus.innerText = 'Thank you! Your message has been received.';
                formStatus.className = 'form-status success';
                contactForm.reset();
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formStatus.className = 'form-status';
                }, 5000);
            }).catch((error) => {
                console.error('Form submission error:', error);
                formStatus.innerText = 'Oops! Something went wrong. Please try again.';
                formStatus.className = 'form-status error';
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    }

});
