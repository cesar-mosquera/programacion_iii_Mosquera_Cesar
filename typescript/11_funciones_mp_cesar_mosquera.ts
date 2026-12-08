"use strict";

function calcularValorItem(precioUnitario: number, cantidad: number): number {
    return precioUnitario * cantidad;
}

const precioUnidad: number = 150;
const unidadesVendidas: number = 2;
const ingresoTotal: number = calcularValorItem(precioUnidad, unidadesVendidas);
console.log(`Ingreso total por venta: $${ingresoTotal}`);

function calcularCostoNeto(
    precioBruto: number, factorUtilidad: number, merma: number): number {
    return precioBruto * factorUtilidad - merma;
}

const precioBruto: number = 200;
const factorUtilidad: number = 0.85;
const merma: number = 10;

const costoNeto: number = calcularCostoNeto(precioBruto, factorUtilidad, merma);
console.log(`Costo neto del ítem: $${costoNeto}`);

function puedeDespachar(
    stockActual: number, pedido: number, stockMinimo: number, diasDemora: number, margenDias: number)
    : boolean {
    const stockRestante: number = stockActual - pedido;
    return stockRestante >= stockMinimo && diasDemora <= 10 + margenDias;
}
const despachoAprobado: boolean = puedeDespachar(7000, 3000, 1000, 8, 2);
console.log(`¿Puede despachar? ${despachoAprobado ? "Sí" : "No"}`);

function calcularBalanceInventario(entradas: number, salidas: number, dias: number):
{
    balanceDiario: number;
    balancePeriodo: number;
    superavitStock: boolean;
    observaciones: string;
} {
    const balanceDiarioCalculado: number = entradas - salidas;
    const balancePeriodo: number = balanceDiarioCalculado * dias;
    const superavitStock: boolean = entradas > salidas;
    const observaciones: string = superavitStock ? "Entradas superan a las salidas" : "Salidas superan a las entradas";
    return {
        balanceDiario: balanceDiarioCalculado,
        balancePeriodo,
        superavitStock,
        observaciones
    };
}

const balanceInventario = calcularBalanceInventario(1000, 800, 30);
console.log(balanceInventario);
console.log(`Balance diario: ${balanceInventario.balanceDiario} unidades`);
console.log(`Balance en 30 días: ${balanceInventario.balancePeriodo} unidades`);
console.log(`¿Hay superávit de stock? ${balanceInventario.superavitStock ? "Sí" : "No"}`);

interface EstadoInventario {
    stockActual: number;
    pedido: number;
    stockMinimo: number;
    diasDemora: number;
    margenDias: number;
}

function evaluarEstadoInventario(estado: EstadoInventario): string {
    const { stockActual, pedido, stockMinimo, diasDemora, margenDias } = estado;
    const despachoOk = stockActual - pedido >= stockMinimo && diasDemora <= 10 + margenDias;

    if (despachoOk) {
        return "Inventario estable y listo para despachar.";
    } else {
        return "Alerta de stock mínimo o demora de proveedor. No despachar.";
    }
}

const estadoActualInventario: EstadoInventario = {
    stockActual: 7000,
    pedido: 3000,
    stockMinimo: 1000,
    diasDemora: 8,
    margenDias: 2
};

const mensajeEstadoInventario: string = evaluarEstadoInventario(estadoActualInventario);
console.log(mensajeEstadoInventario);

let stockBodegaPrincipal: number = 7000;
let stockBodegaSecundaria: number = 5000;
const capacidadMaximaPrincipal: number = 10000;
const reservaMinimaSecundaria: number = 1000;

function transferirStock(cantidadSolicitada: number): void {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    } else {
        const espacioDisponible: number = capacidadMaximaPrincipal - stockBodegaPrincipal;
        if (cantidadSolicitada > espacioDisponible) {
            console.log(`No se puede transferir. Solo hay espacio para ${espacioDisponible} unidades.`);
            return;
        } else if (stockBodegaSecundaria - cantidadSolicitada < reservaMinimaSecundaria) {
            console.log(`No se puede transferir. La bodega secundaria debe mantener una reserva de ${reservaMinimaSecundaria} unidades.`);
            return;
        } else {
            stockBodegaPrincipal += cantidadSolicitada;
            stockBodegaSecundaria -= cantidadSolicitada;
            console.log(`Transferencia exitosa. Bodega principal: ${stockBodegaPrincipal}, Bodega secundaria: ${stockBodegaSecundaria}`);
        }
        console.log(`Stock en bodega principal: ${stockBodegaPrincipal}`);
    }
}

transferirStock(2000);
transferirStock(4000);

console.table({ stockBodegaPrincipal, stockBodegaSecundaria });

function calcularPrecioFinal(precioBase: number, descuentoFactor: number, recargoUrgencia?: number): number {
    let precioFinal: number = precioBase * descuentoFactor;
    if (recargoUrgencia) {
        precioFinal *= recargoUrgencia;
    }
    return precioFinal;
}

const precioBase: number = 200;
const factorDescuento: number = 0.85;
const precioConUrgencia: number = calcularPrecioFinal(precioBase, factorDescuento, 1.2);
console.log(`Precio con recargo por urgencia: $${precioConUrgencia}`);
const precioSinUrgencia: number = calcularPrecioFinal(precioBase, factorDescuento);
console.log(`Precio sin recargo por urgencia: $${precioSinUrgencia}`);

function calcularDiasCobertura(
    stockDisponible: number, ritmoDiario: number,
    ventaDiaria: number = 200, stockSeguridad: number = 2500): number {
    const stockUtilizable: number = Math.max(0, stockDisponible - stockSeguridad);
    const diasPorVenta: number = stockUtilizable / ventaDiaria;
    const semanasCobertura: number = diasPorVenta / 7;
    return ritmoDiario * semanasCobertura;
}

const stockDisponible: number = 7000;
const ritmoDiario: number = 7;
const coberturaEstimada: number = calcularDiasCobertura(stockDisponible, ritmoDiario);
console.log(`Cobertura estimada de inventario: ${coberturaEstimada.toFixed(2)} días`);
const coberturaPersonalizada: number = calcularDiasCobertura(stockDisponible, ritmoDiario, 250, 2000);
console.log(`Cobertura con parámetros personalizados: ${coberturaPersonalizada.toFixed(2)} días`);