"use strict";

class ItemInventario {
    constructor(
        public codigo: string,
        protected stock: number
    ) {}

    obtenerStock(): number {
        return this.stock;
    }

    reponer(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de reposición inválida");
        }
        this.stock += cantidad;
    }

    despachar(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de despacho inválida");
        }
        if (cantidad > this.stock) {
            throw new Error("Stock insuficiente");
        }
        this.stock -= cantidad;
    }

    procesarSalida(): number {
        this.despachar(500);
        return 1000;
    }
}

class ProductoPerecedero extends ItemInventario {
    constructor(stock: number) {
        super("PER-01", stock);
    }

    despachoMuestra(): number {
        this.despachar(1000);
        return 4000;
    }

    override procesarSalida(): number {
        this.despachar(4000);
        return 7000;
    }
}

class RepuestoTecnico extends ItemInventario {
    constructor(stock: number) {
        super("REP-01", stock);
    }

    despachoPedidoMayorista(): number {
        this.despachar(1500);
        return 8500;
    }

    override procesarSalida(): number {
        this.despachar(3000);
        return 5000;
    }
}

const lotePerecedero = new ProductoPerecedero(15000);
const repuestoTecnico = new RepuestoTecnico(8000);
console.log(lotePerecedero.procesarSalida());
console.log(repuestoTecnico.procesarSalida());