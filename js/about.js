
document.addEventListener("DOMContentLoaded", () => {

    const roleNode = document.getElementById("role-rotator");

    if (!roleNode) return;

    const roleNames = [
        "Aspiring developer.",
        "Web developer.",
        "AI & ML enthusiast.",
        "Aspiring data analyst.",
        "Writer & storyteller.",
        "Artist & illustrator.",
        "Visual designer.",
        "Voice-over enthusiast."
    ];

    let roleIndex = 0;

    // Respect reduced-motion accessibility settings.
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    setInterval(() => {

        roleIndex = (roleIndex + 1) % roleNames.length;

        roleNode.style.opacity = "0";
        roleNode.style.transform = "translateY(7px)";

        setTimeout(() => {

            roleNode.textContent = roleNames[roleIndex];

            roleNode.style.opacity = "1";
            roleNode.style.transform = "translateY(0)";

        }, 200);

    }, 2500);

});
