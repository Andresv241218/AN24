
/* ========================================
   AN24 - HERO ANIMATIONS
======================================== */

export function initHeroAnimation() {

    // VERIFY GSAP
    if (!window.gsap) {
        console.warn("AN24: GSAP no está disponible.");
        return;
    }

    const gsap = window.gsap;

    const hero = document.querySelector(".hero");

    if (!hero) return;

    // ACCESSIBILITY
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    // ELEMENTS
    const eyebrow = hero.querySelector(".hero__eyebrow");
    const title = hero.querySelector(".hero__title");
    const description = hero.querySelector(".hero__description");
    const actions = hero.querySelector(".hero__actions");
    const trust = hero.querySelector(".hero__trust");

    const visual = hero.querySelector(".hero__visual");
    const mainCard = hero.querySelector(".hero-card");
    const floatingCards = hero.querySelectorAll(".hero-floating");

    // INITIAL TIMELINE
    const timeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    timeline
        .from(eyebrow, {
            y: 25,
            opacity: 0,
            duration: 0.7
        })
        .from(title, {
            y: 45,
            opacity: 0,
            duration: 1
        }, "-=0.4")
        .from(description, {
            y: 25,
            opacity: 0,
            duration: 0.7
        }, "-=0.6")
        .from(actions, {
            y: 20,
            opacity: 0,
            duration: 0.6
        }, "-=0.4")
        .from(trust, {
            y: 15,
            opacity: 0,
            duration: 0.5
        }, "-=0.3")
        .from(visual, {
            scale: 0.92,
            opacity: 0,
            duration: 1
        }, "-=0.8")
        .from(mainCard, {
            rotateY: -15,
            rotateX: 10,
            y: 35,
            duration: 1
        }, "-=0.6")
        .from(floatingCards, {
            y: 25,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6
        }, "-=0.5");

    // FLOATING CARD MOVEMENT
    floatingCards.forEach((card, index) => {

        gsap.to(card, {
            y: index % 2 === 0 ? -10 : 10,
            duration: 2.5 + index * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.25
        });

    });

    // DESKTOP MOUSE PARALLAX
    const desktopQuery = window.matchMedia(
        "(min-width: 901px) and (pointer: fine)"
    );

    if (desktopQuery.matches && visual && mainCard) {

        const rotateX = gsap.quickTo(mainCard, "rotationX", {
            duration: 0.5,
            ease: "power2.out"
        });

        const rotateY = gsap.quickTo(mainCard, "rotationY", {
            duration: 0.5,
            ease: "power2.out"
        });

        visual.addEventListener("mousemove", (event) => {

            const rect = visual.getBoundingClientRect();

            const x = (
                (event.clientX - rect.left) / rect.width
            ) - 0.5;

            const y = (
                (event.clientY - rect.top) / rect.height
            ) - 0.5;

            rotateX(-y * 8);
            rotateY(x * 8);

        });

        visual.addEventListener("mouseleave", () => {

            rotateX(4);
            rotateY(-8);

        });

    }

}
