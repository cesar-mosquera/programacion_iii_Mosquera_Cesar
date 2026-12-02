function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const motorTotal: number = 120; // en KW
const tiempoVuelo: number = 5; // en horas

const consumoTotal: number = calcularConsumo(motorTotal, tiempoVuelo);
console.log(`Consumo total de energía: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en KW
const eficiencia: number = 0.85; // 85%
const perdidas: number = 10; // en KW

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva: ${potenciaEfectiva} kW`);

function puedeAtacar(
    energia: number,
    consumo: number,
    reservas: number,
    temperatura: number,
    incrementoTecnico: number
): boolean {
    const energiaDisponible: number = energia - consumo;
    return energiaDisponible >= reservas && temperatura <= 100 + incrementoTecnico;
}

const autorizado: boolean = puedeAtacar(5000, 3000, 1000, 80, 2);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion: number, consumo: number, horas: number): {
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
} {
    const balancePorHora: number = produccion - consumo;
    const balanceTotal: number = balancePorHora * horas;
    const superavit: boolean = produccion > consumo;
    return { balancePorHora, balanceTotal, superavit, observacion: superavit ? "Produccion excede el consumo" : "Consumo excede la producción"}
}

const balance = calcularBalance(1000, 800, 24);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora} kW`);
console.log(`Balance total en 24 horas: ${balance.balanceTotal} kWh`);
console.log(`¿Hay superávit? ${balance.superavit ? "Sí" : "No"}`);

interface EstadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo) {
    const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
    const puedeAtacar = energia - consumo >= reserva && temperatura <= 100 + incrementoTecnico;

    if (puedeAtacar) {
        return "Vuelo seguro y listo para atacar.";
    } else {
        return "Alerta de energía o temperatura. No se puede atacar.";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);