document.addEventListener("DOMContentLoaded", () => {

    const timeline = document.querySelector(".edu-timeline");
    const progressFill = document.querySelector(".edu-progress-fill");
    const entries = document.querySelectorAll("[data-edu-entry]");

    if (!timeline || !progressFill || !entries.length) return;

    // Highlight the timeline entry currently in view.
    const observer = new IntersectionObserver((observations) => {
        observations.forEach((observation) => {
            if (observation.isIntersecting) {
                entries.forEach(entry => entry.classList.remove("is-active"));
                observation.target.classList.add("is-active");
            }
        });
    }, {
        rootMargin: "-30% 0px -45% 0px",
        threshold: 0
    });

    entries.forEach(entry => observer.observe(entry));

    // Animate the timeline progress line while scrolling.
    let ticking = false;

    function updateProgress() {
        const rect = timeline.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const start = viewportHeight * 0.55;
        const distance = rect.height;
        const travelled = start - rect.top;

        let progress = travelled / distance;
        progress = Math.max(0, Math.min(1, progress));

        progressFill.style.height = `${progress * 100}%`;

        ticking = false;
    }

    function requestProgressUpdate() {
        if (!ticking) {
            window.requestAnimationFrame(updateProgress);
            ticking = true;
        }
    }

    window.addEventListener("scroll", requestProgressUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestProgressUpdate);

    updateProgress();

});