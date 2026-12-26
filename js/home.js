
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       Rotating Professional Roles
    ========================= */

    const roleNode = document.getElementById("role-rotator");

    if (roleNode) {

        const roles = [
            "Software development",
            "Computer Science",
            "Web development",
            "Artificial intelligence",
            "Machine learning",
            "Data analysis",
            "Creative technology",
            "Visual design",
            "Writing & storytelling"
        ];

        let roleIndex = 0;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!reduceMotion) {

            window.setInterval(() => {

                roleIndex = (roleIndex + 1) % roles.length;

                roleNode.style.opacity = "0";
                roleNode.style.transform = "translateY(7px)";

                window.setTimeout(() => {

                    roleNode.textContent = roles[roleIndex];

                    roleNode.style.opacity = "1";
                    roleNode.style.transform = "translateY(0)";

                }, 220);

            }, 2600);

        }

    }


    /* =========================
       Project Image Fallbacks
    ========================= */


    document.querySelectorAll(".featured-project-visual img").forEach(img => {

    img.addEventListener("load", () => {
        img.closest(".featured-project-visual")
            ?.classList.add("image-loaded");
    });

});

    document.querySelectorAll(
        ".home-featured-project img, .home-project-card img"
    ).forEach(img => {

        img.addEventListener("error", () => {
            img.style.display = "none";
        });

    });

});
