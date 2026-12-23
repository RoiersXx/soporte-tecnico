

document.addEventListener("DOMContentLoaded", () => {
    initWhatsAppDynamicMessage();
    initSmoothScrolling();
});


function initWhatsAppDynamicMessage() {
    const btnWhatsapp = document.querySelector(".btn-whatsapp");
    if (!btnWhatsapp) return;

    // Número real con código de país 52 (México) + 10 dígitos
    const tuNumeroTelefono = "525572238031"; 

    // Obtener la hora actual del dispositivo del cliente
    const horaActual = new Date().getHours();
    let saludo = "Hola";

    if (horaActual >= 6 && horaActual < 12) {
        saludo = "Buenos%20días";
    } else if (horaActual >= 12 && horaActual < 19) {
        saludo = "Buenas%20tardes";
    } else {
        saludo = "Buenas%20noches";
    }

    const textoMensaje = `${saludo}!%20Escaneé%20tu%20código%20QR%20y%20me%20gustaría%20cotizar%20un%20servicio%20para%20mi%20computadora.`;

    // Reemplazar el enlace del botón con los datos reales y dinámicos
    btnWhatsapp.href = `https://wa.me/${tuNumeroTelefono}?text=${textoMensaje}`;
}

function initSmoothScrolling() {
    const enlacesMenu = document.querySelectorAll('.nav-links a, .hero-buttons a');

    enlacesMenu.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Si el enlace apunta a una sección interna (empieza con #)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Calcular la posición restando la altura de la barra de navegación fija
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}


const tarjetas = document.querySelectorAll('.card');
const observerOptions = {
    root: null,
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

tarjetas.forEach(tarjeta => {
    tarjeta.style.opacity = '0';
    tarjeta.style.transform = 'translateY(20px)';
    tarjeta.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(tarjeta);
});
