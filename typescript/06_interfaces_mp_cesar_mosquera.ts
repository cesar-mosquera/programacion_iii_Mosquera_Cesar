"use strict";

type EncargadoBodega = {
  nombre: string;
  turnoHoras: number;
  correo: string;
  activo: boolean;
};

const encargado1: EncargadoBodega = {
  nombre: "Cesar Mosquera",
  turnoHoras: 8,
  correo: "cesar.bodega@example.com",
  activo: true
};
console.log(`Encargado 1: ${encargado1.nombre}, ${encargado1.turnoHoras}h, ${encargado1.correo}, ${encargado1.activo}`);

interface ItemInventario {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  disponible: boolean;
}

const item1: ItemInventario = {
  id: 1,
  nombre: "Freno de Disco",
  precio: 35,
  stock: 15,
  disponible: true
};
console.log(`Ítem 1: ${item1.nombre}, Precio: $${item1.precio}, Stock: ${item1.stock}, Disponible: ${item1.disponible}`);

const item2: ItemInventario = {
  id: 2,
  nombre: "Piñón Trasero",
  precio: 22,
  stock: 0,
  disponible: false
};
console.log(`Ítem 2: ${item2.nombre}, Precio: $${item2.precio}, Stock: ${item2.stock}, Disponible: ${item2.disponible}`);

const inventario: Array<ItemInventario> = [item1, item2];
console.log("Lista de control de inventario:");
inventario.forEach((item) => {
  console.log(`- ${item.nombre}, Precio: $${item.precio}, Stock: ${item.stock}, Disponible: ${item.disponible}`);
});