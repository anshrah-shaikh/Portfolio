
/* =========================================
   CONTACT PAGE INTERACTIONS
   Personal Archive
========================================= */


/* =========================================
   3D CONTACT CONSOLE TILT
========================================= */

const contactConsole = document.querySelector('#contactConsole');

if (contactConsole) {

    const consoleWrap = contactConsole.closest('.contact-console-wrap');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const finePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    ).matches;


    if (consoleWrap && !reducedMotion && finePointer) {

        consoleWrap.addEventListener('mousemove', (event) => {

            const rect = contactConsole.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 2.5;
            const rotateX = ((centerY - y) / centerY) * 2.5;

            contactConsole.style.transform = `
                perspective(1400px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
            `;

        });


        consoleWrap.addEventListener('mouseleave', () => {

            contactConsole.style.transform = `
                perspective(1400px)
                rotateX(0deg)
                rotateY(0deg)
            `;

        });

    }

}


/* =========================================
   CONNECTION CARD ENTRANCE
========================================= */

const connectionCards = document.querySelectorAll('.connection-card');

if (connectionCards.length) {

    connectionCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 70}ms`;

    });

}


/* =========================================
   COPY BUTTON FEEDBACK
========================================= */

/*
   The actual clipboard functionality is handled
   by main.js through the data-copy attribute.

   This section adds a small visual confirmation
   when the button has been copied successfully.
*/

const copyButton = document.querySelector('.copy-email');

if (copyButton) {

    const copyObserver = new MutationObserver(() => {

        if (copyButton.textContent.trim() === 'Copied') {

            copyButton.classList.add('copy-success');

        } else {

            copyButton.classList.remove('copy-success');

        }

    });

    copyObserver.observe(copyButton, {
        childList: true,
        characterData: true,
        subtree: true
    });

}
