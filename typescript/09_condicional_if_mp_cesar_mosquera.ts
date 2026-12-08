"use strict";

const stockActual: number = 80;
const unidadesVendidas: number = 60;
const demandaPendiente: number = 70;

const indiceRotacion: number = stockActual + unidadesVendidas + demandaPendiente;

let clasificacionStock: "Baja" | "Media" | "Alta" | "Crítica";

if (indiceRotacion < 100) {
    clasificacionStock = "Baja";
} else if (indiceRotacion >= 100 && indiceRotacion < 200) {
    clasificacionStock = "Media";
} else if (indiceRotacion >= 200 && indiceRotacion < 300) {
    clasificacionStock = "Alta";
} else {
    clasificacionStock = "Crítica";
}

console.log(`Índice de rotación: ${indiceRotacion}, Clasificación: ${clasificacionStock}`);

const stockBodega: number = 7000;
const despachoPedido: number = 3000;
const stockSeguridad: number = 1000;

const estadoInventario: string = stockBodega - despachoPedido >= stockSeguridad
    ? "Stock seguro"
    : "Alerta de reposición";
console.log(`Estado del inventario: ${estadoInventario}`);

const lecturaStockLector: number | null = null;

const conteoManualRespaldo: number = 1500;

const stockEstimado: number = lecturaStockLector ?? conteoManualRespaldo;
console.log(`Stock estimado: ${stockEstimado}`);