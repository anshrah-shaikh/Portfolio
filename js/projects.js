
document.addEventListener("DOMContentLoaded", () => {

    const cards = [...document.querySelectorAll(".showcase-card")];
    const filters = document.querySelectorAll(".project-filter");
    const searchInput = document.getElementById("projectSearch");
    const emptyMessage = document.getElementById("projectsEmpty");
    const resultCount = document.getElementById("projectResultCount");

    let activeFilter = "all";


    // FILTER AND SEARCH

    function updateProjects() {

        const searchTerm = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach(card => {

            const category = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                activeFilter === "all" || category === activeFilter;

            const matchesSearch =
                cardText.includes(searchTerm);

            const visible = matchesCategory && matchesSearch;

            card.classList.toggle("is-hidden", !visible);
            card.classList.toggle("is-visible", visible);

            card.setAttribute("aria-hidden", String(!visible));

            visibleCount += visible ? 1 : 0;

        });

        emptyMessage.hidden = visibleCount !== 0;

        resultCount.textContent =
            `${String(visibleCount).padStart(2, "0")} PROJECTS DISPLAYED`;

    }


    // CATEGORY BUTTONS

    filters.forEach(button => {

        button.addEventListener("click", () => {

            activeFilter = button.dataset.filter;

            filters.forEach(filter => {

                const selected = filter === button;

                filter.classList.toggle("active", selected);
                filter.setAttribute("aria-pressed", String(selected));

            });

            updateProjects();

        });

    });


    // SEARCH

    searchInput.addEventListener("input", updateProjects);


    // IMAGE HANDLING

    document.querySelectorAll(".showcase-image img")
        .forEach(img => {

            const handleLoaded = () => {
                img.classList.add("image-loaded");
                img.parentElement.classList.add("image-loaded");
            };

            const handleError = () => {
                img.style.display = "none";
                img.parentElement.classList.remove("image-loaded");
            };

            img.addEventListener("load", handleLoaded);
            img.addEventListener("error", handleError);

            // Handle images already loaded from cache
            if (img.complete) {

                if (img.naturalWidth > 0) {
                    handleLoaded();
                } else {
                    handleError();
                }

            }

        });


    // INITIAL DISPLAY

    updateProjects();

});
