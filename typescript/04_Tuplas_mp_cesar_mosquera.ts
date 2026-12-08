"use strict";

type UbicacionBodega = [number, number];

const ubicacion: UbicacionBodega = [1, 4];
console.log("Ubicación en bodega:", ubicacion);

console.log("Pasillo:", ubicacion[0]);
console.log("Estante:", ubicacion[1]);

ubicacion[0] = 2;
ubicacion[1] = 7;
console.log("Ubicación modificada:", ubicacion);
console.log("Longitud de ubicación:", ubicacion.length);

type LoteProducto = [number, number, number];
const lote: LoteProducto = [101, 15, 20];
console.log("Lote:", lote);
console.log("ID:", lote[0], "| Stock:", lote[1], "| Precio:", lote[2]);

const itemResumen: [string, number] = ["Cadena", 12];
console.log("Resumen inicial:", itemResumen);

itemResumen[0] = "Aceite";
itemResumen[1] = 25;
console.log("Resumen actualizado:", itemResumen);

const unidades: number = 12;
const precioUnitario: number = 18;

const calculoLote: [number, string] =
  precioUnitario <= 0 || unidades < 0
    ? [0, "Error: Datos inválidos"]
    : [unidades * precioUnitario, "exitoso"];

const [valorTotal, estado] = calculoLote;
if (estado === "exitoso") {
  console.log("Valor total del lote:", valorTotal);
}
console.log("Valor total:", valorTotal, "| Estado:", estado);