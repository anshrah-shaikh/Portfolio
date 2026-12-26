document.addEventListener("DOMContentLoaded", () => {

    const cards = [...document.querySelectorAll(".skill-card")];
    const filters = document.querySelectorAll(".skill-filter");
    const searchInput = document.getElementById("skillSearch");
    const emptyMessage = document.getElementById("skillsEmpty");
    const resultCount = document.getElementById("skillsResultCount");

    if (!cards.length || !searchInput || !emptyMessage) return;

    let activeFilter = "all";

    function updateSkills() {

        const searchTerm = searchInput.value.trim().toLowerCase();

        let visibleCount = 0;

        cards.forEach(card => {

            const category = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                activeFilter === "all" || category === activeFilter;

            const matchesSearch =
                cardText.includes(searchTerm);

            const shouldShow = matchesCategory && matchesSearch;

            card.classList.toggle("is-hidden", !shouldShow);
            card.classList.toggle("is-visible", shouldShow);

            card.setAttribute("aria-hidden", String(!shouldShow));

            visibleCount += shouldShow ? 1 : 0;

        });

        emptyMessage.hidden = visibleCount !== 0;

        resultCount.textContent =
            `${String(visibleCount).padStart(2, "0")} CATEGORIES DISPLAYED`;

    }


    // Category filters
    filters.forEach(button => {

        button.addEventListener("click", () => {

            activeFilter = button.dataset.filter;

            filters.forEach(filter => {
                const isActive = filter === button;

                filter.classList.toggle("active", isActive);
                filter.setAttribute("aria-pressed", String(isActive));
            });

            updateSkills();

        });

        button.setAttribute(
            "aria-pressed",
            String(button.classList.contains("active"))
        );

    });


    // Search
    searchInput.addEventListener("input", updateSkills);


    // Initial display
    updateSkills();


    // Subtle pointer tilt on desktop
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (canHover.matches) {

        cards.forEach(card => {

            card.addEventListener("mousemove", event => {

                if (card.classList.contains("is-hidden")) return;

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((centerY - y) / centerY) * 2;
                const rotateY = ((x - centerX) / centerX) * 2;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;

            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });

        });

    }

});