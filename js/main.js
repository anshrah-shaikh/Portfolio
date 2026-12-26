
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (toggle && nav) {

        toggle.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(isOpen));

        });


        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");

            });

        });


        // Close navigation when clicking outside it.
        document.addEventListener("click", event => {

            if (
                !nav.contains(event.target) &&
                !toggle.contains(event.target)
            ) {

                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");

            }

        });


        // Close navigation with Escape.
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealElements = document.querySelectorAll(".reveal");

    if (
        revealElements.length &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        // Keep content visible if IntersectionObserver is unavailable.
        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =========================
       COPY TO CLIPBOARD
    ========================= */

    document.querySelectorAll("[data-copy]").forEach(button => {

        button.addEventListener("click", async () => {

            const textToCopy = button.dataset.copy;

            if (!textToCopy) return;

            try {

                await navigator.clipboard.writeText(textToCopy);

                const originalText = button.textContent;

                button.textContent = "Copied!";

                window.setTimeout(() => {
                    button.textContent = originalText;
                }, 1400);

            } catch {

                window.location.href = "mailto:" + textToCopy;

            }

        });

    });


    /* =========================
       GALLERY LIGHTBOX
    ========================= */

    const lightbox = document.querySelector(".lightbox");

    if (lightbox) {

        const lightboxImage = lightbox.querySelector("img");
        const closeButton = lightbox.querySelector(".lightbox-close");

        document.querySelectorAll(".gallery-item img").forEach(img => {

            img.addEventListener("click", () => {

                if (!lightboxImage) return;

                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt || "Expanded gallery image";

                lightbox.classList.add("open");
                document.body.style.overflow = "hidden";

            });

        });


        const closeLightbox = () => {

            lightbox.classList.remove("open");
            document.body.style.overflow = "";

            if (lightboxImage) {
                lightboxImage.removeAttribute("src");
            }

        };


        closeButton?.addEventListener("click", closeLightbox);


        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });


        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains("open")
            ) {
                closeLightbox();
            }

        });

    }

});
