/**
 * File: script.js
 * Description: Client-side JavaScript for the Delicious Bites website.
 * Handles responsive navigation toggling, smooth scrolling, theme toggling, and scroll animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    /**
     * Handles the mobile navigation menu toggle.
     * Toggles the 'active' class on the navigation list and the 'menu-toggle' button.
     */
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            menuToggle.classList.toggle('active');
            // Accessibility enhancement: Toggle aria-expanded
            const isExpanded = menuToggle.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close nav menu when a link is clicked (for single-page navigation)
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('active')) {
                    navList.classList.remove('active');
                    menuToggle.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    /**
     * Theme Toggling Functionality
     */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    let sunIcon, moonIcon;

    if (themeToggleBtn) {
        sunIcon = themeToggleBtn.querySelector('.sun-icon');
        moonIcon = themeToggleBtn.querySelector('.moon-icon');
    }

    // Helper function to set the correct icons and aria-label
    const setIcons = (isDarkMode) => {
        if (sunIcon && moonIcon) {
            sunIcon.style.display = isDarkMode ? 'none' : 'block';
            moonIcon.style.display = isDarkMode ? 'block' : 'none';
        }
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-label', isDarkMode ? 'Toggle light mode' : 'Toggle dark mode');
        }
    };

    // Apply saved theme on load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark-theme') {
        body.classList.add('dark-theme');
        setIcons(true);
    } else { // Defaults to light-theme if no saved theme or saved as 'light-theme'
        body.classList.remove('dark-theme'); // Ensure it's not present
        setIcons(false);
        if (!savedTheme) { // Explicitly save light-theme if no theme was set
             localStorage.setItem('theme', 'light-theme');
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDarkMode = body.classList.toggle('dark-theme'); // Toggle and get the new state
            localStorage.setItem('theme', isDarkMode ? 'dark-theme' : 'light-theme');
            setIcons(isDarkMode);
        });
    }


    /**
     * Implements smooth scrolling for all anchor links within the page.
     * Prevents default jump and scrolls smoothly to the target section.
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate position considering fixed header height
                const headerOffset = document.querySelector('.main-header').offsetHeight || 0;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset - 20; // -20 for extra padding

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * Adds 'active' class to the current navigation link based on scroll position.
     * This visually highlights the section the user is currently viewing.
     */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a');

    const highlightNavLink = () => {
        let current = '';
        sections.forEach(section => {
            // Adjust for header height and a bit more offset to trigger active state earlier
            const sectionTop = section.offsetTop - document.querySelector('.main-header').offsetHeight - 80;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink(); // Call on load to set initial active state


    /**
     * Intersection Observer for scroll animations
     * Adds 'is-visible' class to elements when they enter the viewport.
     */
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the item is visible
    });

    animateElements.forEach(element => {
        observer.observe(element);
    });
});