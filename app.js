/* ==========================================================================
   GRAVITY GAMING CAFE - CUSTOM APP INTERACTIONS
   Author: Award-Winning UI/UX Development Team
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. PREMIUM PRELOADER ANIMATION
       -------------------------------------------------------------------------- */
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loader-progress-bar');
    const loaderPercent = document.getElementById('loader-percent');
    
    let progress = 0;
    const intervalTime = 15; // Speed of loader bar progress (1.5 seconds total)
    
    const updateLoader = () => {
        progress += 1;
        if (loaderBar) loaderBar.style.width = `${progress}%`;
        if (loaderPercent) loaderPercent.textContent = progress;
        
        if (progress < 100) {
            setTimeout(updateLoader, intervalTime);
        } else {
            // Loading completed, fade out loader
            setTimeout(() => {
                if (loader) {
                    loader.classList.add('fade-out');
                    // Enable body scrolling after loader fades out
                    document.body.style.overflow = 'visible';
                }
                // Trigger stats counters if already in view
                triggerStatsObserver();
            }, 300);
        }
    };
    
    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';
    updateLoader();


    /* --------------------------------------------------------------------------
       2. SCROLLING NAVBAR TRANSITION
       -------------------------------------------------------------------------- */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* --------------------------------------------------------------------------
       3. MOBILE NAVIGATION DRAWER
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu drawer when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    /* --------------------------------------------------------------------------
       4. NAVIGATION SCROLL SPY (ACTIVE LINK HIGHLIGHTING)
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 150; // offset for nav height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
            
            if (correspondingNavLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    correspondingNavLink.classList.add('active');
                } else {
                    correspondingNavLink.classList.remove('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', scrollSpy);


    /* --------------------------------------------------------------------------
       5. GAME VAULT - DYNAMIC LIBRARY FILTER
       -------------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const gameCards = document.querySelectorAll('.game-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active state from all filters
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to current
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            gameCards.forEach(card => {
                const cardCategories = card.getAttribute('data-categories').split(' ');
                
                if (filterValue === 'all' || cardCategories.includes(filterValue)) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    /* --------------------------------------------------------------------------
       6. DIGITAL MENU - TAB CATEGORY SWAP
       -------------------------------------------------------------------------- */
    const menuTabButtons = document.querySelectorAll('.menu-tab-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    
    const showMenuCategory = (category) => {
        menuCards.forEach(card => {
            const cardCategory = card.getAttribute('data-menu-category');
            if (cardCategory === category) {
                card.classList.remove('hide-menu');
            } else {
                card.classList.add('hide-menu');
            }
        });
    };
    
    // Initial load: show Bestseller Combos (default category)
    showMenuCategory('combos');
    
    menuTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            menuTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const categoryValue = button.getAttribute('data-menu');
            showMenuCategory(categoryValue);
        });
    });


    /* --------------------------------------------------------------------------
       7. LIVE BOOKING STATION CALCULATOR
       -------------------------------------------------------------------------- */
    const platformSelect = document.getElementById('platform');
    const durationSelect = document.getElementById('duration');
    const priceDisplay = document.getElementById('estimated-price');
    const reservationForm = document.getElementById('reservation-form');
    
    // Set default date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }
    
    // Calculate cost based on inputs
    const calculateEstimatedPrice = () => {
        if (!platformSelect || !durationSelect || !priceDisplay) return;
        
        const selectedOption = platformSelect.options[platformSelect.selectedIndex];
        const ratePerHour = parseInt(selectedOption.getAttribute('data-rate'), 10);
        const durationHours = parseInt(durationSelect.value, 10);
        
        const totalCost = ratePerHour * durationHours;
        priceDisplay.textContent = `₹${totalCost}`;
    };
    
    if (platformSelect && durationSelect) {
        platformSelect.addEventListener('change', calculateEstimatedPrice);
        durationSelect.addEventListener('change', calculateEstimatedPrice);
        calculateEstimatedPrice(); // run initial calculation
    }
    
    // Format details & redirect to WhatsApp API on submit
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('client_name').value;
            const platformName = platformSelect.options[platformSelect.selectedIndex].text;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const duration = durationSelect.value;
            const gamers = document.getElementById('gamers').value;
            const totalFee = priceDisplay.textContent;
            
            // Format WhatsApp Message string
            const waMessageText = `Hello Gravity Gaming Cafe Aligarh! 🎮\n` + 
                                  `I'd like to book a station slot:\n\n` + 
                                  `• *Name:* ${name}\n` +
                                  `• *Platform:* ${platformName}\n` +
                                  `• *Date:* ${date}\n` +
                                  `• *Time:* ${time}\n` +
                                  `• *Duration:* ${duration} Hour(s)\n` +
                                  `• *No. of Players:* ${gamers} Player(s)\n` +
                                  `• *Estimated Fee:* ${totalFee}\n\n` +
                                  `Please confirm availability! Thank you.`;
            
            const encodedMessage = encodeURIComponent(waMessageText);
            const waUrl = `https://wa.me/919634549428?text=${encodedMessage}`;
            
            // Open WhatsApp Web/App Link in new tab
            window.open(waUrl, '_blank');
        });
    }


    /* --------------------------------------------------------------------------
       8. ANIMATED SPEEDOMETER STATS COUNTER
       -------------------------------------------------------------------------- */
    const statsCounterElements = document.querySelectorAll('.stat-number');
    let animatedCounters = false;
    
    const animateStats = () => {
        statsCounterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const increment = target / (duration / 16); // 60fps frame increments
            let current = 0;
            
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    if (target >= 1000) {
                        counter.textContent = `${Math.floor(current / 100) / 10}k+`; // formatted as 2.5k+, 1.2k+
                        if (target === 1200) {
                            counter.textContent = `${Math.floor(current)}+`; // standard 1200+
                        }
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target >= 1000 ? (target === 1200 ? `${target}+` : `${target / 1000}k+`) : `${target}+`;
                }
            };
            
            updateCount();
        });
    };
    
    const triggerStatsObserver = () => {
        const statsSection = document.getElementById('stats');
        if (!statsSection) return;
        
        const observerOptions = {
            root: null,
            threshold: 0.2 // when 20% of section is visible
        };
        
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animatedCounters) {
                    animateStats();
                    animatedCounters = true;
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        statsObserver.observe(statsSection);
    };


    /* --------------------------------------------------------------------------
       9. CUSTOM REVIEWS SLIDER
       -------------------------------------------------------------------------- */
    const reviewSlides = document.querySelectorAll('.review-slide');
    const prevBtn = document.getElementById('prev-review-btn');
    const nextBtn = document.getElementById('next-review-btn');
    let currentSlide = 0;
    let reviewTimer = null;
    
    const showSlide = (index) => {
        reviewSlides.forEach(slide => slide.classList.remove('active'));
        
        currentSlide = index;
        if (currentSlide >= reviewSlides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = reviewSlides.length - 1;
        
        reviewSlides[currentSlide].classList.add('active');
        
        // Reset timer
        resetReviewTimer();
    };
    
    const nextReview = () => {
        showSlide(currentSlide + 1);
    };
    
    const prevReview = () => {
        showSlide(currentSlide - 1);
    };
    
    const resetReviewTimer = () => {
        if (reviewTimer) clearInterval(reviewTimer);
        reviewTimer = setInterval(nextReview, 6000); // cycle review every 6 seconds
    };
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevReview);
        nextBtn.addEventListener('click', nextReview);
        resetReviewTimer(); // start auto sliding
    }
});
