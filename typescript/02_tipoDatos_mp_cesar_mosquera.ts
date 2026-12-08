"use strict";

console.log("Tipos de datos en TypeScript - Control de Inventario");

const codigoProducto: number = 101;
console.log(`codigoProducto: ${codigoProducto}`);

const nombreProducto: string = "Freno de Disco";
console.log(`nombreProducto: ${nombreProducto}`);

const disponibleEnStock: boolean = true;
console.log(`disponibleEnStock: ${disponibleEnStock}`);

const lotesRegistrados: number[] = [10, 25, 15, 30, 20];
console.log(`lotesRegistrados: ${lotesRegistrados}`);

const encargadoBodega: string = "Cesar";
const stockActual: number = 30;
const ingresoNuevoLote: number = 5;
console.log(`encargadoBodega: ${encargadoBodega}, stockActual: ${stockActual}, ingresoNuevoLote: ${ingresoNuevoLote}`);
console.log("ingresoNuevoLote: " + ingresoNuevoLote);

// Expresiones dentro de ${}
console.log(`TOTAL DE UNIDADES EN INVENTARIO: ${stockActual + ingresoNuevoLote}`);