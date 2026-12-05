
/* ========================================
   AN24 - SCROLL ANIMATIONS
   GSAP + ScrollTrigger
======================================== */

export function initScrollAnimations() {

    // Comprobar disponibilidad de GSAP
    if (!window.gsap || !window.ScrollTrigger) {
        console.warn("AN24: GSAP o ScrollTrigger no están disponibles.");
        return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    // Respetar la preferencia de movimiento del usuario
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
        return;
    }

    // Animación individual de elementos
    function revealElements(selector, options = {}) {

        const elements = gsap.utils.toArray(selector);

        elements.forEach((element) => {

            gsap.from(element, {
                y: options.y ?? 35,
                opacity: 0,
                duration: options.duration ?? 0.8,
                delay: options.delay ?? 0,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: element,
                    start: options.start ?? "top 88%",
                    once: true
                }
            });

        });
    }

    // ENCABEZADOS DE SECCIÓN
    revealElements(
        ".section-heading",
        {
            y: 30,
            duration: 0.9
        }
    );

    // SERVICIOS
    revealElements(
        ".service-card",
        {
            y: 45,
            duration: 0.8
        }
    );

    // PRODUCTOS
    revealElements(
        ".product-card",
        {
            y: 45,
            duration: 0.85
        }
    );

    // PROYECTOS
    revealElements(
        ".project-card",
        {
            y: 45,
            duration: 0.85
        }
    );

    // PROCESO
    revealElements(
        ".process-step",
        {
            y: 35,
            duration: 0.75
        }
    );

    // NOSOTROS
    revealElements(
        ".about__content",
        {
            y: 40,
            duration: 0.9
        }
    );

    // SOLUCIONES PERSONALIZADAS
    revealElements(".custom-solutions__text");
    revealElements(".custom-solutions__item", 
        {
          y: 30,
          duration: 0.8
        });

    // TESTIMONIOS
    revealElements(
        ".testimonials__empty",
        {
            y: 30,
            duration: 0.8
        }
    );

    // PREGUNTAS FRECUENTES
    revealElements(
        ".faq-item",
        {
            y: 25,
            duration: 0.7
        }
    );

    // CONTACTO
    revealElements(
        ".contact__content",
        {
            y: 40,
            duration: 0.9
        }
    );

    // Actualizar posiciones de ScrollTrigger
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    }, { once: true });

    console.log("AN24 | Animaciones de desplazamiento inicializadas.");

}
