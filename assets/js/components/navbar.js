
/* ========================================
   AN24 - NAVBAR CONTROLLER
======================================== */

export function initNavbar() {

    const header = document.querySelector("#site-header");
    const links = document.querySelectorAll(".navbar__link");

    if (!header) return;

    // HEADER SCROLL EFFECT
    function updateHeader() {
        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 30
        );
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    // ACTIVE SECTION DETECTION
    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(
        (entries) => {

            const visibleSections = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) =>
                    b.intersectionRatio - a.intersectionRatio
                );

            if (!visibleSections.length) return;

            const activeId = visibleSections[0].target.id;

            links.forEach(link => {

                const isActive =
                    link.getAttribute("href") === `#${activeId}`;

                link.classList.toggle("active", isActive);

                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }

            });

        },
        {
            rootMargin: "-25% 0px -55% 0px",
            threshold: [0, 0.1, 0.25, 0.5]
        }
    );

    sections.forEach(section => observer.observe(section));

    // CLOSE MENU AFTER NAVIGATION
    links.forEach(link => {
        link.addEventListener("click", () => {

            const mobileLinks = document.querySelector("#navbar-links");
            const toggle = document.querySelector("#menu-toggle");

            mobileLinks?.classList.remove("is-open");
            toggle?.setAttribute("aria-expanded", "false");

        });
    });

}
