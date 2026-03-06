/**
 * Muestra un mensaje al hacer clic en el botón.
 */
function mostrarMensaje() {
    const mensajes = [
        '¡La Web 3.0 trae datos vinculados, IA y descentralización!',
        'La evolución web no se detiene. Sigue aprendiendo.',
        'De HTML estático a aplicaciones en tiempo real. ¡Qué viaje!'
    ];
    const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)];
    alert(mensaje);
}

// Asegurar que la función sea global (por si abres el HTML con file://)
window.mostrarMensaje = mostrarMensaje;

// También escuchar el clic cuando el DOM esté listo (por si falla el onclick)
document.addEventListener('DOMContentLoaded', function () {
    var boton = document.querySelector('button');
    if (boton) {
        boton.addEventListener('click', mostrarMensaje);
    }
});
