document.addEventListener('DOMContentLoaded', () => {
    
    /* ----------------------------------------------------------------------
       1. Mobile Navigation & Toggle
       ---------------------------------------------------------------------- */
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const siteNav = document.querySelector('.site-nav');
    const navLinks = document.querySelectorAll('.site-nav a');

    mobileMenuToggle.addEventListener('click', () => {
        siteNav.classList.toggle('open');
        // Simple animation for hamburger icon toggle
        mobileMenuToggle.style.transform = siteNav.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0deg)';
        mobileMenuToggle.style.transition = 'transform 0.3s ease';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                siteNav.classList.remove('open');
                mobileMenuToggle.style.transform = 'rotate(0deg)';
            }
        });
    });

    /* ----------------------------------------------------------------------
       2. Scroll Reveal & Navbar Background update
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.site-nav .nav-links li a:not(.nav-contact-btn)');

    // Intersection Observer for scroll reveal animations
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.05, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => scrollObserver.observe(el));

    // Active Navigation Highlight on Scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Adjustment for fixed header height
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    /* ----------------------------------------------------------------------
       3. Project Filtering 
       ---------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                
                if (filterValue === 'all' || (categories && categories.includes(filterValue))) {
                    card.style.display = 'flex';
                    // Small timeout to allow display flex to apply before opacity transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Matches CSS transition time
                }
            });
        });
    });

});