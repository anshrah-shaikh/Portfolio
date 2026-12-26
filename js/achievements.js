
/* =========================================
   ACHIEVEMENTS PAGE
   Carousel Interactions
========================================= */


/* =========================================
   INITIALISE ALL CAROUSELS
========================================= */

document.querySelectorAll('[data-carousel]').forEach(carousel => {

    const cards = Array.from(
        carousel.querySelectorAll('.archive-card')
    );

    const track = carousel.querySelector('.carousel-track');

    const previousButton = carousel.querySelector('.carousel-arrow.previous');
    const nextButton = carousel.querySelector('.carousel-arrow.next');

    const currentNumber = carousel.querySelector('.current-number');
    const totalNumber = carousel.querySelector('.total-number');

    const dotsContainer = carousel.querySelector('.carousel-dots');

    if (!cards.length || !track) return;


    let activeIndex = 0;

    let touchStartX = 0;
    let touchEndX = 0;

    let pointerStartX = 0;
    let pointerStartY = 0;


    /* =====================================
       IMAGE FALLBACKS
    ===================================== */

    cards.forEach(card => {

        const image = card.querySelector('.archive-card-media img');
        const media = card.querySelector('.archive-card-media');

        if (!image || !media) return;

        const showFallback = () => {

            image.style.display = 'none';
            media.classList.remove('image-loaded');

        };

        const showImage = () => {

            image.style.display = 'block';
            media.classList.add('image-loaded');

        };

        image.addEventListener('load', showImage);
        image.addEventListener('error', showFallback);

        // Account for images that loaded before listeners were attached.
        if (image.complete && image.naturalWidth > 0) {
            showImage();
        } else if (image.complete && image.naturalWidth === 0) {
            showFallback();
        }

    });


    /* =====================================
       CREATE NAVIGATION DOTS
    ===================================== */

    if (dotsContainer) {

        dotsContainer.innerHTML = '';

        cards.forEach((card, index) => {

            const dot = document.createElement('button');

            dot.type = 'button';
            dot.className = 'carousel-dot';

            dot.setAttribute(
                'aria-label',
                `Go to slide ${index + 1}`
            );

            dot.addEventListener('click', () => {
                goToSlide(index);
            });

            dotsContainer.appendChild(dot);

        });

    }

    const dots = dotsContainer
        ? Array.from(dotsContainer.querySelectorAll('.carousel-dot'))
        : [];


    /* =====================================
       COUNTER
    ===================================== */

    if (totalNumber) {
        totalNumber.textContent = String(cards.length).padStart(2, '0');
    }


    /* =====================================
       UPDATE CAROUSEL
    ===================================== */

    function updateCarousel() {

        const total = cards.length;

        cards.forEach((card, index) => {

            card.classList.remove(
                'active',
                'previous-card',
                'next-card',
                'far-card'
            );

            let distance = index - activeIndex;

            // Wrap positions so the carousel loops continuously.
            if (distance > total / 2) {
                distance -= total;
            }

            if (distance < -total / 2) {
                distance += total;
            }


            if (distance === 0) {

                card.classList.add('active');

            } else if (distance === -1) {

                card.classList.add('previous-card');

            } else if (distance === 1) {

                card.classList.add('next-card');

            } else {

                card.classList.add('far-card');

            }


            card.setAttribute(
                'aria-hidden',
                distance === 0 ? 'false' : 'true'
            );

            // Prevent hidden cards from receiving keyboard focus.
            card.inert = distance !== 0;

        });


        // Update current slide number.
        if (currentNumber) {

            currentNumber.textContent = String(
                activeIndex + 1
            ).padStart(2, '0');

        }


        // Update dots.
        dots.forEach((dot, index) => {

            const isActive = index === activeIndex;

            dot.classList.toggle('active', isActive);

            dot.setAttribute(
                'aria-current',
                isActive ? 'true' : 'false'
            );

        });


        // Disable controls for single-card carousels.
        const isSingleCard = total <= 1;

        if (previousButton) {
            previousButton.disabled = isSingleCard;
        }

        if (nextButton) {
            nextButton.disabled = isSingleCard;
        }

    }


    /* =====================================
       NAVIGATION
    ===================================== */

    function goToSlide(index) {

        activeIndex = (index + cards.length) % cards.length;

        updateCarousel();

    }


    function nextSlide() {

        goToSlide(activeIndex + 1);

    }


    function previousSlide() {

        goToSlide(activeIndex - 1);

    }


    /* =====================================
       ARROW BUTTONS
    ===================================== */

    previousButton?.addEventListener('click', previousSlide);

    nextButton?.addEventListener('click', nextSlide);


    /* =====================================
       CLICK NEIGHBOURING CARDS
    ===================================== */

    cards.forEach((card, index) => {

        card.addEventListener('click', () => {

            if (index !== activeIndex) {
                goToSlide(index);
            }

        });

    });


    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    carousel.addEventListener('keydown', event => {

        if (
            event.target.closest('button') &&
            event.target !== previousButton &&
            event.target !== nextButton
        ) {
            return;
        }

        if (event.key === 'ArrowRight') {

            event.preventDefault();
            nextSlide();

        }

        if (event.key === 'ArrowLeft') {

            event.preventDefault();
            previousSlide();

        }

    });


    /* =====================================
       TOUCH SWIPE
    ===================================== */

    track.addEventListener('touchstart', event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    track.addEventListener('touchend', event => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) < 45) return;

        if (difference > 0) {
            nextSlide();
        } else {
            previousSlide();
        }

    }, { passive: true });


    /* =====================================
       MOUSE DRAG SWIPE
    ===================================== */

    track.addEventListener('pointerdown', event => {

        if (event.pointerType !== 'mouse') return;

        pointerStartX = event.clientX;
        pointerStartY = event.clientY;

    });


    track.addEventListener('pointerup', event => {

        if (event.pointerType !== 'mouse') return;

        const differenceX = event.clientX - pointerStartX;
        const differenceY = event.clientY - pointerStartY;

        // Avoid treating normal clicks as swipes.
        if (Math.abs(differenceX) < 65) return;

        // Ignore primarily vertical pointer movement.
        if (Math.abs(differenceY) > Math.abs(differenceX)) return;

        if (differenceX < 0) {
            nextSlide();
        } else {
            previousSlide();
        }

    });


    /* =====================================
       INITIAL STATE
    ===================================== */

    updateCarousel();

});
