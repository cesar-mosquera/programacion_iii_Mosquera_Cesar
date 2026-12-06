"use strict";

let datoEscaner: any = "120";
datoEscaner = 120;
datoEscaner = true;
datoEscaner = null;
console.log(`Dato actual del escáner: ${datoEscaner}`);

let entradaEscaneada: any = "50";
let stockActual: number = 30;
const stockCombinado = entradaEscaneada + stockActual;
console.log(`Stock combinado (concatenación): ${stockCombinado}`);

entradaEscaneada = 50;
const stockSumado = entradaEscaneada + stockActual;
console.log(`Stock sumado: ${stockSumado}`);

const entradaDesconocida: unknown = "25";
if (typeof entradaDesconocida === "string") {
    const nuevoStock = parseInt(entradaDesconocida) + stockActual;
    console.log(`Nuevo stock validado: ${nuevoStock}`);
} else {
    console.log("El dato ingresado no es un string válido.");
}

function falloCriticoInventario(mensaje: string): never {
    throw new Error(mensaje);
}

const stockRegistrado: number = -5;
const minimoPermitido: number = 0;
if (stockRegistrado < minimoPermitido) {
    falloCriticoInventario("¡Alerta crítica! El stock del inventario no puede ser negativo.");
}

console.log("El sistema de control de inventario está funcionando correctamente.");