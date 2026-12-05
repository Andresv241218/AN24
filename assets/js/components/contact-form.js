
const WHATSAPP_NUMBER = "51998879649";

export function initContactForm() {
    const form = document.querySelector("#contact-form");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.querySelector('[name="name"]')?.value.trim();
        const email = form.querySelector('[name="email"]')?.value.trim();
        const service = form.querySelector('[name="service"]')?.value;
        const message = form.querySelector('[name="message"]')?.value.trim();

        if (!name || !email || !service || !message) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        const whatsappMessage = `
¡Hola AN24! Quiero solicitar una cotización.

*Mis datos:*
Nombre: ${name}
Correo: ${email}

*Servicio de interés:*
${service}

*Descripción del proyecto:*
${message}

Quedo atento a su respuesta. ¡Gracias!
        `.trim();

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}
