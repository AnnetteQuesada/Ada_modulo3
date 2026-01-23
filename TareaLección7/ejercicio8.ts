class Vehiculo {
    arrancar(): void {
        console.log("El vehículo arranca.");
    }
}

class Coche extends Vehiculo {
    arrancar(): void {
        console.log("El coche arranca con llave.");
    }
}

class Moto extends Vehiculo {
    arrancar(): void {
        console.log("La moto arranca con botón eléctrico.");
    }
}

let vehiculos: Vehiculo[] = [new Coche(), new Moto()];
vehiculos.forEach(v => v.arrancar());