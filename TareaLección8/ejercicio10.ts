interface Mantenimiento {
    calcularCostoMantenimiento(): number;
}

class Vehiculo {
    constructor(public marca: string, public modelo: string) {}
    detallesVehiculo(): void {
        console.log(`Vehículo: ${this.marca} ${this.modelo}`);
    }
}

class Automovil extends Vehiculo implements Mantenimiento {
    kilometraje: number;
    constructor(marca: string, modelo: string, kilometraje: number) {
        super(marca, modelo);
        this.kilometraje = kilometraje;
    }
    detallesVehiculo(): void {
        console.log(`Automóvil: ${this.marca} ${this.modelo}, Kilometraje: ${this.kilometraje}`);
    }
    calcularCostoMantenimiento(): number {
        return this.kilometraje * 0.05;
    }
}

class Moto extends Vehiculo implements Mantenimiento {
    cilindrada: number;
    constructor(marca: string, modelo: string, cilindrada: number) {
        super(marca, modelo);
        this.cilindrada = cilindrada;
    }
    detallesVehiculo(): void {
        console.log(`Moto: ${this.marca} ${this.modelo}, Cilindrada: ${this.cilindrada}cc`);
    }
    calcularCostoMantenimiento(): number {
        return this.cilindrada * 0.1;
    }
}

let auto = new Automovil("Toyota", "Corolla", 50000);
auto.detallesVehiculo();
console.log("Costo mantenimiento:", auto.calcularCostoMantenimiento());