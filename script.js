// Calcula el precio total
function calcularPrecio(precioUnitario, cantidad) {
    return precioUnitario * cantidad;
}

// Verifica si aún hay tazas disponibles
function puedeReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}

// Selecciona los elementos de la página
const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector(".contador-tazas");

// Escucha un doble clic sobre el botón
botonReservar.addEventListener("dblclick", function () {
    const tazasActuales = Number(contadorTazas.textContent);

    if (puedeReservar(tazasActuales)) {
        contadorTazas.textContent = tazasActuales - 1;
        console.log("Reserva registrada");
    }

    if (Number(contadorTazas.textContent) === 0) {
        console.log("No hay cupos disponibles");
    }
});