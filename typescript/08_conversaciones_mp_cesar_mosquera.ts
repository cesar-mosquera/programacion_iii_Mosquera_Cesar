"use strict";

const unidadesIngresadas = "120";
const ajusteStock: number = 30;

const stockTotal = parseInt(unidadesIngresadas) + ajusteStock;
console.log(`Stock total: ${stockTotal}`);

const stockTotalNumero = Number(unidadesIngresadas) + ajusteStock;
console.log(`Stock total (usando Number): ${stockTotalNumero}`);

const stockTotal2 = +unidadesIngresadas + ajusteStock;
console.log(`Stock total (usando operador +): ${stockTotal2}`);

const stockTotalString = stockTotal.toString();
console.log(`Stock total como string: ${stockTotalString}`);

const precioUnitarioTexto = "18.75";
const valorTotalCompra = parseFloat(precioUnitarioTexto) * ajusteStock;
console.log(`Valor total del ajuste (usando parseFloat): ${valorTotalCompra}`);