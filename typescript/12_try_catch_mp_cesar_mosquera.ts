"use strict";

console.log("Iniciando módulo de control de inventario..");
try {
    const registroInventario = '{"stock":}';
    const datosInventario = JSON.parse(registroInventario);
    console.log("Datos de inventario leídos correctamente:", datosInventario);
} catch (error) {
    console.error("Error al leer los datos del inventario:", error);
} finally {
    console.log("Finalizando módulo de control de inventario..");
}
console.log("Módulo de control de inventario finalizado.");