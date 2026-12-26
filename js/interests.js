
/* =========================================
   PERSONAL ARCHIVE — INTERESTS CAROUSEL
========================================= */


/* =========================================
   INTEREST COLLECTION
========================================= */

const interests = [

    {
        title: "Software development",
        category: "TECHNOLOGY",
        symbol: "{ }",
        theme: "blue",
        description:
            "Building useful digital experiences, learning new technologies and turning ideas into working projects."
    },

    {
        title: "Web development",
        category: "DIGITAL",
        symbol: "&lt;/&gt;",
        theme: "blue",
        description:
            "Front-end experiences, full-stack applications, interaction design and thoughtful interfaces."
    },

    {
        title: "AI & data science",
        category: "RESEARCH",
        symbol: "∑",
        theme: "violet",
        description:
            "Machine learning, data exploration, intelligent systems and the stories hidden in data."
    },

    {
        title: "Art & illustration",
        category: "CREATIVE",
        symbol: "🖌︎",
        theme: "rose",
        description:
            "Traditional and digital art, drawing, illustration, visual studies and experimenting with different mediums."
    },

    {
        title: "Design & visual identity",
        category: "DESIGN",
        symbol: "◈",
        theme: "gold",
        description:
            "Logo design, monogramming, typography, character design, composition and creative direction."
    },

    {
        title: "Animation & immersive worlds",
        category: "EXPLORATION",
        symbol: "◎",
        theme: "violet",
        description:
            "Motion and visual storytelling, with a growing interest in learning animation, AR, VR, MR and XR."
    },

    {
        title: "Languages & cultures",
        category: "CULTURE",
        symbol: "あ",
        theme: "rose",
        description:
            "Learning languages, exploring how people communicate and discovering stories across cultures."
    },

    {
        title: "Narration & voice",
        category: "AUDIO",
        symbol: "♫",
        theme: "teal",
        description:
            "Voice-overs, narration, voice acting and exploring how sound can give a story its presence."
    },

    {
        title: "Craft & making",
        category: "HANDS-ON",
        symbol: "✧",
        theme: "gold",
        description:
            "Hands-on crafts, creative experiments and making things with care and attention to detail."
    },

    {
        title: "Writing & worldbuilding",
        category: "LITERATURE",
        symbol: "Aa",
        theme: "rose",
        description:
            "Fiction, poetry, character arcs, imagined histories and building entire worlds from a single idea."
    },

    {
        title: "Reading & research",
        category: "DISCOVERY",
        symbol: "⌕",
        theme: "teal",
        description:
            "Stories, history, ideas and independent research across subjects that catch my attention."
    },

    {
        title: "Audio & visual storytelling",
        category: "STORYTELLING",
        symbol: "◉",
        theme: "blue",
        description:
            "Exploring the relationship between voice, imagery, atmosphere, editing and narrative."
    }

];


/* =========================================
   ELEMENTS
========================================= */

const stage = document.querySelector(".carousel-stage");

const previousButton = document.querySelector(".carousel-arrow.prev");
const nextButton = document.querySelector(".carousel-arrow.next");

const currentNumber = document.querySelector(".current-number");
const progressFill = document.querySelector(".progress-fill");

const dotsContainer = document.querySelector(".carousel-dots");

let currentIndex = 0;

const total = interests.length;


/* =========================================
   CREATE CARDS
========================================= */

if (stage) {

    interests.forEach((interest, index) => {

        const card = document.createElement("article");

        card.className = "interest-card";

        card.dataset.theme = interest.theme;

        card.innerHTML = `

            <div class="interest-card-top">

                <span class="interest-card-number">
                    NO. ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="interest-card-category">
                    ${interest.category}
                </span>

            </div>


            <div class="interest-card-content">

                <div class="interest-card-symbol">
                    ${interest.symbol}
                </div>

                <h3>${interest.title}</h3>

                <p>${interest.description}</p>

            </div>


            <div class="interest-card-bottom">
            </div>

        `;

        stage.appendChild(card);

    });

}


/* =========================================
   CREATE NAVIGATION DOTS
========================================= */

interests.forEach((interest, index) => {

    const dot = document.createElement("button");

    dot.className = "carousel-dot";

    dot.type = "button";

    dot.setAttribute(
        "aria-label",
        `Show interest ${index + 1}: ${interest.title}`
    );

    dot.addEventListener("click", () => {
        showInterest(index);
    });

    dotsContainer?.appendChild(dot);

});


/* =========================================
   UPDATE CAROUSEL
========================================= */

function showInterest(index) {

    if (!stage) return;

    currentIndex = (index + total) % total;

    const cards = stage.querySelectorAll(".interest-card");

    const dots = dotsContainer?.querySelectorAll(".carousel-dot");


    cards.forEach((card, cardIndex) => {

        card.classList.remove(
            "active",
            "previous",
            "next-card",
            "far"
        );

        const previousIndex =
            (currentIndex - 1 + total) % total;

        const nextIndex =
            (currentIndex + 1) % total;


        if (cardIndex === currentIndex) {

            card.classList.add("active");

            card.setAttribute("aria-current", "true");

        } else if (cardIndex === previousIndex) {

            card.classList.add("previous");

            card.removeAttribute("aria-current");

        } else if (cardIndex === nextIndex) {

            card.classList.add("next-card");

            card.removeAttribute("aria-current");

        } else {

            card.classList.add("far");

            card.removeAttribute("aria-current");

        }

    });


    /* Update navigation dots */

    dots?.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

        dot.setAttribute(
            "aria-current",
            index === currentIndex ? "true" : "false"
        );

    });


    /* Update counter */

    const displayedNumber =
        String(currentIndex + 1).padStart(2, "0");

    if (currentNumber) {
        currentNumber.textContent = displayedNumber;
    }


    /* Update progress */

    if (progressFill) {

        progressFill.style.width =
            `${((currentIndex + 1) / total) * 100}%`;

    }

}


/* =========================================
   ARROW NAVIGATION
========================================= */

previousButton?.addEventListener("click", () => {

    showInterest(currentIndex - 1);

});


nextButton?.addEventListener("click", () => {

    showInterest(currentIndex + 1);

});


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "ArrowLeft") {

        showInterest(currentIndex - 1);

    }

    if (event.key === "ArrowRight") {

        showInterest(currentIndex + 1);

    }

});


/* =========================================
   TOUCH / SWIPE NAVIGATION
========================================= */

let touchStartX = 0;
let touchEndX = 0;

stage?.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


stage?.addEventListener("touchend", event => {

    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 45) return;

    if (difference > 0) {

        showInterest(currentIndex + 1);

    } else {

        showInterest(currentIndex - 1);

    }

}, { passive: true });


/* =========================================
   INITIALISE
========================================= */

showInterest(0);
