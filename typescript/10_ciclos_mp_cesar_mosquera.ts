"use strict";

const conteosAuditoria: number[] = [450, -1, 780, 0, 1200, 1500, 2000, -50, 650];

let stockNormal: number = 0;
let stockReposicion: number = 0;
let conteosInvalidos: number = 0;

for (const cantidad of conteosAuditoria) {
    if (cantidad < 0) {
        conteosInvalidos++;
        console.log(`Conteo inválido: ${cantidad}`);
    } else if (cantidad <= 1000) {
        stockReposicion++;
        console.log(`Stock bajo / a reponer: ${cantidad}`);
    } else {
        stockNormal++;
        console.log(`Stock normal: ${cantidad}`);
    }
}

console.log(`Total de registros con stock normal: ${stockNormal}`);
console.log(`Total de registros en reposición: ${stockReposicion}`);
console.log(`Total de conteos inválidos: ${conteosInvalidos}`);