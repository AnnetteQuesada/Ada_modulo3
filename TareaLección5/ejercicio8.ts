class Vehiculo {
    marca: string;
    modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    mostrarInfo(): string {
        return `${this.marca} ${this.modelo}`;
    }
}

class Coche extends Vehiculo {
    tipoCombustible: string;

    constructor(marca: string, modelo: string, tipoCombustible: string) {
        super(marca, modelo);
        this.tipoCombustible = tipoCombustible;
    }

    mostrarInfo(): string {
        return `${super.mostrarInfo()} - Combustible: ${this.tipoCombustible}`;
    }
}

class Motocicleta extends Vehiculo {
    cilindrada: number;

    constructor(marca: string, modelo: string, cilindrada: number) {
        super(marca, modelo);
        this.cilindrada = cilindrada;
    }

    mostrarInfo(): string {
        return `${super.mostrarInfo()} - Cilindrada: ${this.cilindrada}cc`;
    }
}

let coche2 = new Coche("Honda", "Civic", "Gasolina");
let moto1 = new Motocicleta("Yamaha", "R3", 300);

console.log(coche2.mostrarInfo());
console.log(moto1.mostrarInfo());