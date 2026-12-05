
export function initPreloader() {
    const preloader = document.querySelector("#preloader");

    if (!preloader) return;

    let isHidden = false;

    function hidePreloader() {
        if (isHidden) return;

        isHidden = true;

        preloader.classList.add("is-hidden");
        preloader.setAttribute("aria-hidden", "true");

        setTimeout(() => {
            preloader.remove();
        }, 800);
    }

    // Ocultar cuando la página termine de cargar.
    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, { once: true });
    }

    // Respaldo: nunca dejar el preloader bloqueando la página.
    setTimeout(hidePreloader, 3000);
}
