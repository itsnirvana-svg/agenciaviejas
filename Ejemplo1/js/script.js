document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. CONTROL DEL MENÚ MÓVIL (HAMBURGUESA)
    // ==========================================
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (menuToggle && navMenu) {
        const toggleMenu = () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            
            // Bloquea el scroll del fondo cuando el menú está abierto para mejorar la UX
            document.body.style.overflow = !isExpanded ? 'hidden' : '';
        };

        menuToggle.addEventListener('click', toggleMenu);

        // Hace que el menú se cierre solo al pulsar una sección
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) toggleMenu();
            });
        });
    }

    // ==========================================
    // 2. DISPARADOR DE LA ALERTA (FORMULARIO BÚSQUEDA)
    // ==========================================
    const botonViaje = document.querySelector('.btn-submit');
    
    if (botonViaje) {
        botonViaje.addEventListener('click', (evento) => {
            const form = botonViaje.closest('form');
            
            if (form) {
                // Validamos que el navegador apruebe los campos obligatorios antes de disparar la alerta
                if (form.checkValidity()) {
                    evento.preventDefault(); 
                    alert('¡Gracias por tu interés! Un asesor experto se pondrá en contacto contigo muy pronto.');
                }
            }
        });
    }

    // ==========================================
    // 3. CONTROL DEL FORMULARIO DE CONTACTO
    // ==========================================
    const formulario = document.querySelector('.contact-form');

    if (formulario) {
        formulario.addEventListener('submit', (evento) => {
            // 1. Evitamos que la página se recargue por defecto
            evento.preventDefault(); 

            // 2. Capturamos los valores de los inputs usando sus IDs con condicionales de seguridad
            const inputNombre = document.getElementById('nombre');
            const inputEmail = document.getElementById('email');

            if (inputNombre && inputEmail) {
                const nombreUsuario = inputNombre.value;
                const emailUsuario = inputEmail.value;

                // 3. Mostramos un mensaje de éxito en pantalla
                alert(`¡Gracias ${nombreUsuario}! Hemos registrado tu correo: ${emailUsuario}.`);
                
                // 4. Limpiamos el formulario después de enviarlo
                formulario.reset();
            }
        });
    }

    // ==========================================
    // 4. MOSTRAR / OCULTAR MENSAJE EXTRA
    // ==========================================
    const botonMensaje = document.getElementById("btnMensaje");
    const mensajeExtra = document.getElementById("mensaje");

    // Guardamos la lógica dentro de la carga del DOM y verificamos que ambos elementos existan
    if (botonMensaje && mensajeExtra) {
        botonMensaje.addEventListener("click", () => {
            // Comprobamos el estado actual teniendo en cuenta el estilo computado
            if (mensajeExtra.style.display === "none" || mensajeExtra.style.display === "") {
                mensajeExtra.style.display = "block";
                botonMensaje.textContent = "Ocultar mensaje";
            } else {
                mensajeExtra.style.display = "none";
                botonMensaje.textContent = "Mostrar mensaje";
            }
        });
    }

});