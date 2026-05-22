// TP 17 - Mini Sistema de Gestión

const USER_VALIDO = "romi.31";
const PIN_VALIDO = "311000";

let intentos = 0;
let autenticado = false;

// 1. Autenticación
do {
    let usuario = prompt("Ingrese nombre de usuario:");
    let pin = prompt("Ingrese PIN:");

    intentos++;

    if (usuario === USER_VALIDO && pin === PIN_VALIDO) {
        autenticado = true;
        alert("Bienvenido al sistema, " + usuario);
        console.log("Usuario autenticado correctamente.");
        break;
    } else {
        alert("Usuario o PIN incorrecto. Intento " + intentos + " de 3");
        console.log("Intento fallido N° " + intentos);
    }

} while (intentos < 3);

if (!autenticado) {
    alert("Error: superó el máximo de intentos.");
    console.log("Acceso bloqueado.");
} else {

    // 2. Menú principal
    let opcion = "";

    while (opcion !== "3" && opcion.toUpperCase() !== "ESC") {

        opcion = prompt(
            "MENÚ PRINCIPAL\n" +
            "1. Asignar turnos / inscripciones\n" +
            "2. Calculadora de cuotas\n" +
            "3. Salir\n\n" +
            "Ingrese una opción o ESC para salir:"
        );

        switch (opcion) {

            case "1":
                let cantidad = parseInt(prompt("¿Cuántos turnos desea registrar?"));

                for (let i = 1; i <= cantidad; i++) {
                    let nombre = prompt("Ingrese el nombre de la persona para el turno N° " + i);

                    if (nombre === "") {
                        alert("Nombre vacío. No se registró este turno.");
                        console.log("Turno N° " + i + " omitido por nombre vacío.");
                        continue;
                    }

                    alert("Turno N° " + i + " asignado a " + nombre);
                    console.log("Turno N° " + i + " asignado a " + nombre);
                }
                break;

            case "2":
                let montoBase = parseFloat(prompt("Ingrese el monto base a abonar:"));
                let edad = parseInt(prompt("Ingrese la edad de la persona:"));
                let metodoPago = prompt("Ingrese método de pago: efectivo o tarjeta").toLowerCase();

                let montoFinal = montoBase;
                let descuentoEdad = false;

                if (edad < 18 || edad > 65) {
                    montoFinal = montoBase - (montoBase * 0.20);
                    descuentoEdad = true;
                    alert("Se aplicó descuento del 20% por edad.");
                } else if (metodoPago === "efectivo" && descuentoEdad === false) {
                    montoFinal = montoBase - (montoBase * 0.10);
                    alert("Se aplicó descuento del 10% por pago en efectivo.");
                } else if (metodoPago === "tarjeta") {
                    montoFinal = montoBase + (montoBase * 0.05);
                    alert("Se aplicó recargo del 5% por pago con tarjeta.");
                } else {
                    alert("No se aplicaron descuentos ni recargos.");
                }

                alert("Monto final a abonar: $" + montoFinal.toFixed(2));
                console.log("Monto base: $" + montoBase);
                console.log("Edad: " + edad);
                console.log("Método de pago: " + metodoPago);
                console.log("Monto final: $" + montoFinal.toFixed(2));
                break;

            case "3":
                alert("Saliendo del sistema...");
                console.log("El usuario salió del sistema.");
                break;

            case "ESC":
            case "esc":
                alert("Saliendo del sistema...");
                console.log("El usuario salió con ESC.");
                break;

            default:
                alert("Opción no válida.");
                console.log("Se ingresó una opción inválida: " + opcion);
                break;
        }
    }
}