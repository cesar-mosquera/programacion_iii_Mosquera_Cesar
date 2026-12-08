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
            throw new Error("Reposición inválida");
        }
        this.stock += cantidad;
    }

    despachar(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Despacho inválido");
        }
        if (cantidad > this.stock) {
            throw new Error("Stock insuficiente");
        }
        this.stock -= cantidad;
    }
}

class ProductoPerecedero extends ItemInventario {
    constructor(stock: number) {
        super("PER-01", stock);
    }

    despachoLoteRapido(): number {
        const salida = 3200;
        this.despachar(salida);
        return 8000;
    }

    despachoMuestra(): number {
        this.despachar(1000);
        return 4500;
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
}

const lotePerecedero = new ProductoPerecedero(15000);
const repuestoTecnico = new RepuestoTecnico(8000);
console.log(lotePerecedero.despachoLoteRapido());
console.log(repuestoTecnico.despachoPedidoMayorista());