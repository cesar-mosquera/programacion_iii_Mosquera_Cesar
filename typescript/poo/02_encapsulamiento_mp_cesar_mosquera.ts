"use strict";

class AlmacenInventario {
    private stock: number;
    private capacidadMaxima: number;

    constructor(
        stock: number,
        capacidadMaxima: number
    ) {
        if (!Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(stock) ||
            stock > capacidadMaxima
        ) {
            throw new Error("Configuración de inventario inválida");
        }
        this.capacidadMaxima = capacidadMaxima;
        this.stock = stock;
    }

    obtenerStock(): number {
        return this.stock;
    }

    ingresarStock(cantidad: number): void {
        if (this.stock + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad máxima de almacén superada");
        }
        this.stock += cantidad;
    }

    retirarStock(cantidad: number): void {
        if (cantidad > this.stock) {
            throw new Error("Stock insuficiente para el retiro");
        }
        this.stock -= cantidad;
    }
}

const almacenCentral = new AlmacenInventario(10000, 15000);
try {
    almacenCentral.ingresarStock(3000);
    almacenCentral.retirarStock(4000);
    console.log(almacenCentral.obtenerStock());
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}