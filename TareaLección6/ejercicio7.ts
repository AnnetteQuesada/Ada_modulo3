abstract class Vehiculo {
    protected velocidad: number;

    constructor(velocidad: number) {
        this.velocidad = velocidad;
    }

    abstract mover(): void;
}

class Auto extends Vehiculo {
    mover(): void {
        console.log(`El auto se mueve a ${this.velocidad} km/h.`);
    }
}

class Bicicleta extends Vehiculo {
    mover(): void {
        console.log(`La bicicleta avanza a ${this.velocidad} km/h.`);
    }
}

let auto = new Auto(120);
let bici = new Bicicleta(25);
auto.mover();
bici.mover();