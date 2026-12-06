"use strict";

const stocks: number[] = [10, 25, 15, 8, 20];
console.log("Stocks:", stocks);

const productosNombres: string[] = ["Cadena", "Pastillas", "Aceite"];
console.log("Productos:", productosNombres);

const alertasStockBajo: boolean[] = [false, true, false];
console.log("Alertas stock bajo:", alertasStockBajo);


console.log("Primer stock:", stocks[0]);
console.log("Segundo producto:", productosNombres[1]);

stocks[2] = 30;
productosNombres.push("Neumático");
alertasStockBajo.pop();

console.log("Stocks actualizados:", stocks);
console.log("Productos actualizados:", productosNombres);
console.log("Total de productos:", productosNombres.length);


type ItemInventario = {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  activo: boolean;
};

const inventario: ItemInventario[] = [
  { id: 1, nombre: "Cadena", precio: 18, stock: 12, activo: true },
  { id: 2, nombre: "Pastillas", precio: 12, stock: 0, activo: false },
  { id: 3, nombre: "Aceite", precio: 14, stock: 20, activo: true },
];

console.log("Inventario:", inventario);

const disponibles: ItemInventario[] = inventario.filter(item => item.activo && item.stock > 0);
console.log("Disponibles:", disponibles);

const nombres: string[] = inventario.map(item => item.nombre);
console.log("Nombres en inventario:", nombres);