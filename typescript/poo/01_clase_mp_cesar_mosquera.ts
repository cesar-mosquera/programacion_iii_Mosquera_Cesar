"use strict";

class Bodega {
    nombre: string;
    stock: number;

    constructor(nombre: string, stock: number) {
        this.nombre = nombre;
        this.stock = stock;
    }

    despachar(cantidad: number, stockSeguridad: number): void {
        if (cantidad > this.stock) {
            throw new Error("La cantidad a despachar no puede ser mayor que el stock disponible.");
        }
        this.stock -= cantidad + stockSeguridad;
        console.log(`Despacho realizado desde ${this.nombre}. Stock restante: ${this.stock} unidades`);
    }
}

const bodegaCentral = new Bodega("Bodega Central", 7000);
const bodegaNorte = new Bodega("Bodega Norte", 5000);
const bodegaSur = new Bodega("Bodega Sur", 6000);

console.log("Nombre de la bodega:", bodegaCentral.nombre);
console.log("Stock de la bodega:", bodegaCentral.stock);

bodegaCentral.despachar(3000, 1000);

class LoteInventario {
    codigo: string;
    unidades: number;
    diasAlmacenado: number;
    responsable?: string | null;

    constructor(
        codigo: string,
        unidades: number = 40,
        diasAlmacenado: number = 48,
        responsable?: string
    ) {
        this.codigo = codigo;
        this.unidades = unidades;
        this.diasAlmacenado = diasAlmacenado;
        this.responsable = responsable ?? null;
    }

    evaluarRotacion(): void {
        if (this.unidades > 80 && this.diasAlmacenado < 50) {
            console.log("Lote listo para rotación prioritaria");
        }
    }

    obtenerResponsable(): string {
        return this.responsable ?? "Sin responsable asignado";
    }
}

const lote1: LoteInventario = new LoteInventario("LOT-78", 100, 45, "Cesar");
lote1.evaluarRotacion();
console.log(lote1.obtenerResponsable());

const lote2: LoteInventario = new LoteInventario("LOT-79", 70, 55);
lote2.evaluarRotacion();
console.log(lote2.obtenerResponsable());