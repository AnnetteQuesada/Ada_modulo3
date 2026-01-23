interface VehiculoElectrico {
    cargarBateria(): void;
}

abstract class Transporte {
    abstract mover(): void;
}

class AutobusElectrico extends Transporte implements VehiculoElectrico {
    cargarBateria(): void {
        console.log("Cargando batería del autobús eléctrico...");
    }

    mover(): void {
        console.log("El autobús eléctrico se mueve silenciosamente por la ciudad.");
    }
}

let bus = new AutobusElectrico();
bus.cargarBateria();
bus.mover();