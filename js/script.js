document.addEventListener('DOMContentLoaded', () => {
    // Force dark theme on load
    document.documentElement.setAttribute('data-theme', 'dark');

    /* ==========================================================================
       Hero Name Animation
       ========================================================================== */
    const animatedName = document.getElementById('animated-name');
    if (animatedName) {
        const text = animatedName.textContent;
        animatedName.innerHTML = '';
        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char;
            if (char === ' ') span.style.width = '0.4em';
            span.style.animationDelay = `${i * 0.10}s`;
            animatedName.appendChild(span);
        });
    }

    /* ==========================================================================
       Header Scroll Effect
       ========================================================================== */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Scroll Animations (Intersection Observer)
       ========================================================================== */
    const fadeElements = document.querySelectorAll('.fade-in-scroll');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('visible');

            if (entry.target.classList.contains('about-content')) {
                const revealContainer = document.getElementById('profile-reveal-container');
                if (revealContainer) {
                    setTimeout(() => revealContainer.classList.add('revealed'), 100);
                }
            }

            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    /* ==========================================================================
       Generate Artistic Gallery Carousel (50 items)
       ========================================================================== */
    const artisticTrack = document.getElementById('artistic-gallery');

    if (artisticTrack) {
        const totalArtSlides = 50;

        for (let i = 1; i <= totalArtSlides; i++) {
            const item = document.createElement('div');
            item.className = 'artistic-slide';
            item.innerHTML = `<img src="images/H${i}.webp" alt="Artistic Design ${i}">`;
            artisticTrack.appendChild(item);
        }

        const prevBtnArt = document.querySelector('.prev-btn-art');
        const nextBtnArt = document.querySelector('.next-btn-art');
        let currentArtIndex = 0;

        const updateArtCarousel = () => {
            artisticTrack.style.transform = `translateX(-${currentArtIndex * 100}%)`;
        };

        nextBtnArt?.addEventListener('click', () => {
            currentArtIndex = currentArtIndex < totalArtSlides - 1 ? currentArtIndex + 1 : 0;
            updateArtCarousel();
        });

        prevBtnArt?.addEventListener('click', () => {
            currentArtIndex = currentArtIndex > 0 ? currentArtIndex - 1 : totalArtSlides - 1;
            updateArtCarousel();
        });
    }

    /* ==========================================================================
       Transformations Carousel (5 Items) + Comparison Sliders
       ========================================================================== */
    const transformationsTrack = document.getElementById('transformations-track');

    if (transformationsTrack) {
        const totalTransSlides = 5;

        for (let i = 1; i <= totalTransSlides; i++) {
            const slideHTML = `
                <div class="transformation-slide">
                    <div class="comparison-slider">
                        <!-- Before Image (Base) -->
                        <div class="img-wrapper before-wrapper">
                            <div class="placeholder-box before-placeholder">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                    <polyline points="21 15 16 10 5 21"/>
                                </svg>
                                <span>BEFORE IMAGE</span>
                            </div>
                            <img src="images/before${i}.webp" alt="Before Iris ${i}" class="before-img"
                                onload="this.previousElementSibling.style.opacity='0';"
                                onerror="this.style.display='none';">
                            <div class="trans-label before-label">BEFORE</div>
                        </div>
                        <!-- After Image (Overlay) -->
                        <div class="img-wrapper after-wrapper">
                            <div class="placeholder-box after-placeholder">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                    <polyline points="21 15 16 10 5 21"/>
                                </svg>
                                <span>AFTER IMAGE</span>
                            </div>
                            <img src="images/after${i}.webp" alt="After Iris ${i}" class="after-img"
                                onload="this.previousElementSibling.style.opacity='0';"
                                onerror="this.style.display='none';">
                            <div class="trans-label after-label">AFTER</div>
                        </div>
                        <!-- Draggable vertical line & button handle -->
                        <div class="slider-handle">
                            <div class="handle-button">
                                <svg class="handle-arrow-left" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m15 18-6-6 6-6"/>
                                </svg>
                                <svg class="handle-arrow-right" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m9 18 6-6-6-6"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            transformationsTrack.insertAdjacentHTML('beforeend', slideHTML);
        }

        const prevBtnTrans = document.querySelector('.prev-btn-trans');
        const nextBtnTrans = document.querySelector('.next-btn-trans');
        let currentTransIndex = 0;

        const updateTransCarousel = () => {
            transformationsTrack.style.transform = `translateX(-${currentTransIndex * 100}%)`;
        };

        nextBtnTrans?.addEventListener('click', () => {
            currentTransIndex = currentTransIndex < totalTransSlides - 1 ? currentTransIndex + 1 : 0;
            updateTransCarousel();
        });

        prevBtnTrans?.addEventListener('click', () => {
            currentTransIndex = currentTransIndex > 0 ? currentTransIndex - 1 : totalTransSlides - 1;
            updateTransCarousel();
        });

        // Initialize drag interaction for the comparison sliders
        initComparisonSliders();
    }

    function initComparisonSliders() {
        const sliders = document.querySelectorAll('.comparison-slider');
        let activeSlider = null;

        sliders.forEach(slider => {
            const afterWrapper = slider.querySelector('.after-wrapper');
            const handle = slider.querySelector('.slider-handle');
            const beforeLabel = slider.querySelector('.before-label');
            const afterLabel = slider.querySelector('.after-label');

            // Default position at 50%
            updateSlider(50);

            function updateSlider(pct) {
                pct = Math.max(0, Math.min(100, pct));
                afterWrapper.style.clipPath = `inset(0 0 0 ${pct}%)`;
                handle.style.left = `${pct}%`;

                if (pct < 15) {
                    beforeLabel.style.opacity = (pct / 15).toFixed(2);
                } else {
                    beforeLabel.style.opacity = '1';
                }

                if (pct > 85) {
                    afterLabel.style.opacity = ((100 - pct) / 15).toFixed(2);
                } else {
                    afterLabel.style.opacity = '1';
                }
            }

            slider.updateSlider = updateSlider;

            const startDrag = (clientX) => {
                activeSlider = slider;
                slider.classList.add('dragging');
                const pct = getMousePct(clientX);
                updateSlider(pct);
            };

            slider.addEventListener('mousedown', (e) => {
                if (e.target.closest('.carousel-btn') || e.target.closest('.back-to-top')) return;
                startDrag(e.clientX);
                e.preventDefault();
            });

            slider.addEventListener('touchstart', (e) => {
                if (e.target.closest('.carousel-btn') || e.target.closest('.back-to-top')) return;
                startDrag(e.touches[0].clientX);
            }, { passive: true });

            function getMousePct(clientX) {
                const rect = slider.getBoundingClientRect();
                const x = clientX - rect.left;
                return (x / rect.width) * 100;
            }
        });

        function getMousePctGlobal(slider, clientX) {
            const rect = slider.getBoundingClientRect();
            const x = clientX - rect.left;
            return (x / rect.width) * 100;
        }

        window.addEventListener('mousemove', (e) => {
            if (!activeSlider) return;
            const pct = getMousePctGlobal(activeSlider, e.clientX);
            activeSlider.updateSlider(pct);
        });

        window.addEventListener('touchmove', (e) => {
            if (!activeSlider) return;
            if (e.cancelable) e.preventDefault();
            const pct = getMousePctGlobal(activeSlider, e.touches[0].clientX);
            activeSlider.updateSlider(pct);
        }, { passive: false });

        const endDrag = () => {
            if (activeSlider) {
                activeSlider.classList.remove('dragging');
                activeSlider = null;
            }
        };

        window.addEventListener('mouseup', endDrag);
        window.addEventListener('touchend', endDrag);
        window.addEventListener('touchcancel', endDrag);
    }
});

/* ==========================================================================
   Iris Slider Logic (Portfolio Single Irises)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const sliders = document.querySelectorAll('.iris-slider');

    sliders.forEach(slider => {
        const slides = slider.querySelectorAll('.iris-slide');
        const next = slider.querySelector('.iris-next');
        const prev = slider.querySelector('.iris-prev');
        const track = slider.querySelector('.iris-track');

        let index = 0;
        let startX = 0;
        let isDragging = false;

        function showSlide(i) {
            slides.forEach(s => s.classList.remove('active'));
            slides[i].classList.add('active');
        }

        next.addEventListener('click', () => {
            index = (index + 1) % slides.length;
            showSlide(index);
        });

        prev.addEventListener('click', () => {
            index = (index - 1 + slides.length) % slides.length;
            showSlide(index);
        });

        // Mouse Drag
        track.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.pageX;
        });

        track.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            let diff = startX - e.pageX;
            if (diff > 50) {
                index = (index + 1) % slides.length;
                showSlide(index);
            }
            if (diff < -50) {
                index = (index - 1 + slides.length) % slides.length;
                showSlide(index);
            }
            isDragging = false;
        });

        // Mobile Swipe
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        track.addEventListener('touchend', (e) => {
            let diff = startX - e.changedTouches[0].clientX;
            if (diff > 50) {
                index = (index + 1) % slides.length;
                showSlide(index);
            }
            if (diff < -50) {
                index = (index - 1 + slides.length) % slides.length;
                showSlide(index);
            }
        });
    });
});