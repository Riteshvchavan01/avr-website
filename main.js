/**
 * AVR Technologies - Main JavaScript
 * Handles mobile menu, smooth scrolling, interactions, and training registration.
 */

(function() {
    "use strict";

    // ===== DOM ELEMENTS =====
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileClose = document.getElementById('mobileClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // ===== MENU FUNCTIONS =====
    
    function openMenu() {
        if (!mobileMenu || !mobileOverlay) return;
        
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            mobileMenu.setAttribute('aria-hidden', 'false');
        }, 100);
    }

    function closeMenu() {
        if (!mobileMenu || !mobileOverlay) return;
        
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        mobileMenu.setAttribute('aria-hidden', 'true');
    }

    function smoothScroll(targetId) {
        const target = document.querySelector(targetId);
        if (!target) return;
        
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    // ===== EVENT LISTENERS =====

    if (mobileToggle) {
        mobileToggle.addEventListener('click', openMenu);
    }

    if (mobileClose) {
        mobileClose.addEventListener('click', closeMenu);
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu?.classList.contains('active')) {
            closeMenu();
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                closeMenu();
                setTimeout(() => {
                    smoothScroll(href);
                }, 400);
            } else {
                closeMenu();
            }
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href);
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && mobileMenu?.classList.contains('active')) {
            closeMenu();
        }
    });

    // ===== ACTIVE LINK HIGHLIGHTING (Optional) =====
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                const activeLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    // window.addEventListener('scroll', updateActiveLink);
    
    // ===== INITIALIZATION =====
    
    function init() {
        console.log('AVR Technologies - Navigation initialized');
        
        if (mobileMenu) {
            mobileMenu.setAttribute('aria-hidden', 'true');
            mobileMenu.setAttribute('aria-label', 'Mobile navigation menu');
        }
        
        if (mobileToggle) {
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.setAttribute('aria-controls', 'mobileMenu');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

// ===== GLOBAL FUNCTIONS FOR ONCLICK ATTRIBUTES =====

window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

window.registerInterest = function(trainingName) {
    const select = document.querySelector('.enquiry-card select');
    if (select) {
        const options = select.options;
        for (let i = 0; i < options.length; i++) {
            if (options[i].text.includes(trainingName)) {
                select.selectedIndex = i;
                break;
            }
        }
    }
    const enquiryCard = document.querySelector('.enquiry-card');
    if (enquiryCard) {
        enquiryCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    alert(`You're interested in ${trainingName}. Please fill the form below.`);
};