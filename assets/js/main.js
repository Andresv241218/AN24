
import { initPreloader } from "./components/preloader.js";
import { initNavbar } from "./components/navbar.js";
import { initMobileMenu } from "./components/mobile-menu.js";
import { initContactForm } from "./components/contact-form.js";
import { initHeroAnimation } from "./animations/hero-animation.js";

document.addEventListener("DOMContentLoaded", () => {
    // Componentes principales
    initPreloader();
    initNavbar();
    initMobileMenu();

    // Animaciones
    initHeroAnimation();

    // Formulario de contacto
    initContactForm();

    // Inicializar iconos Lucide
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Año automático del footer
    const currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    console.log("AN24 | Aplicación inicializada correctamente.");
});
