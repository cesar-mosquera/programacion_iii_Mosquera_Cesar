"use strict";

abstract class CentroAbastecimiento {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected rotacion: number
    ) {}

    abstract calcularReposicion(dias: number): number;
    abstract calcularCostoOperativo(dias: number): number;

    mostrarInformacion(): void {
        console.log(`Centro: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Rotación: ${this.rotacion}`);
    }
}

class AlmacenPrincipal extends CentroAbastecimiento {
    override calcularReposicion(dias: number): number {
        return dias * 500;
    }

    override calcularCostoOperativo(dias: number): number {
        return dias * 1000;
    }
}

class BodegaSatelite extends CentroAbastecimiento {
    override calcularReposicion(dias: number): number {
        return dias * 200;
    }

    override calcularCostoOperativo(dias: number): number {
        return dias * 500;
    }
}

const almacenPrincipal = new AlmacenPrincipal("Almacén Principal", 12000, 90);
const bodegaSatelite = new BodegaSatelite("Bodega Satélite", 5000, 75);
almacenPrincipal.calcularReposicion(50);
almacenPrincipal.calcularCostoOperativo(55);
almacenPrincipal.mostrarInformacion();
bodegaSatelite.calcularReposicion(50);
bodegaSatelite.calcularCostoOperativo(55);
bodegaSatelite.mostrarInformacion();

const bodegaSucursal = new BodegaSatelite("Bodega Sucursal", 5000, 33);
bodegaSucursal.calcularReposicion(50);
bodegaSucursal.calcularCostoOperativo(55);
bodegaSucursal.mostrarInformacion();