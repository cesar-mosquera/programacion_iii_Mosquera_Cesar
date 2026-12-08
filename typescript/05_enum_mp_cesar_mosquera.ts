"use strict";

console.log("Enumeraciones en TypeScript - Control de Inventario");

enum CategoriaProducto {
  Repuestos = "Repuestos",
  Herramientas = "Herramientas",
  Accesorios = "Accesorios",
}

const categoriaSeleccionada: CategoriaProducto = CategoriaProducto.Repuestos;
console.log("Categoría seleccionada:", categoriaSeleccionada);

enum EstadoStock {
  Disponible = 1,
  StockBajo,
  Agotado,
}

const estadoActual: EstadoStock = EstadoStock.Disponible;
console.log("Estado actual del producto:", estadoActual);

console.log("Uniones en TypeScript");

type CodigoProducto = number | string;

const codigo1: CodigoProducto = 101;
console.log("Código 1:", codigo1);

const codigo2: CodigoProducto = "SHM-09";
console.log("Código 2:", codigo2);

type TipoMovimiento = "ENTRADA" | "SALIDA";

const movimiento1: TipoMovimiento = "ENTRADA";
console.log(`Movimiento 1: ${movimiento1}`);

console.log("Uniones de literal types en TypeScript");

type ZonaBodega = "Norte" | "Sur" | "Este" | "Oeste";

const zona1: ZonaBodega = "Norte";
console.log(`Zona 1: ${zona1}`);

const zona2: ZonaBodega = "Este";
console.log(`Zona 2: ${zona2}`);

type PrioridadReposicion = 1 | 2 | 3;
const prioridad: PrioridadReposicion = 2;
console.log(`Prioridad de reposición: ${prioridad}`);