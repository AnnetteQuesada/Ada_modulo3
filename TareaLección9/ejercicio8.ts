interface Recurso {
    tipo: string;
    cantidad: number;
}

class NaveEspacial {
    combustible: number;
    capacidadDeCarga: number;
    recursos: Recurso[] = [];

    constructor(combustible: number, capacidadDeCarga: number) {
        this.combustible = combustible;
        this.capacidadDeCarga = capacidadDeCarga;
    }

    viajar(coordenadas: [number, number]): void {
        if (this.combustible > 10) {
            this.combustible -= 10;
            console.log(`Viajando a coordenadas ${coordenadas}`);
        } else {
            console.log("Combustible insuficiente.");
        }
    }

    recolectar(recurso: Recurso): void {
        if (this.capacidadDeCarga >= recurso.cantidad) {
            this.recursos.push(recurso);
            this.capacidadDeCarga -= recurso.cantidad;
            console.log(`Recolectado ${recurso.cantidad} de ${recurso.tipo}`);
        } else {
            console.log("Capacidad insuficiente.");
        }
    }
}

let nave = new NaveEspacial(100, 50);
nave.viajar([10, 20]);
nave.recolectar({ tipo: "Oxígeno", cantidad: 20 });