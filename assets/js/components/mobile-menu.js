
/* ========================================
   AN24 - MOBILE MENU
======================================== */

export function initMobileMenu() {

    const toggle = document.querySelector("#menu-toggle");
    const menu = document.querySelector("#navbar-links");

    if (!toggle || !menu) return;

    function openMenu() {

        menu.classList.add("is-open");

        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Cerrar menú");

        document.body.classList.add("menu-open");

    }

    function closeMenu() {

        menu.classList.remove("is-open");

        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");

        document.body.classList.remove("menu-open");

    }

    function toggleMenu() {

        const isOpen = menu.classList.contains("is-open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    }

    // BUTTON
    toggle.addEventListener("click", toggleMenu);

    // CLOSE WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {

        if (
            !menu.classList.contains("is-open") ||
            event.target.closest("#site-header")
        ) {
            return;
        }

        closeMenu();

    });

    // CLOSE WITH ESCAPE
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // CLOSE WHEN RESIZING TO DESKTOP
    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMenu();
        }

    });

}
