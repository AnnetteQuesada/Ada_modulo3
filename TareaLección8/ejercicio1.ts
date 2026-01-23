abstract class Transporte {
    abstract mover(): void;
}

interface Electrico {
    cargarBateria(): void;
}

interface Combustible {
    llenarTanque(): void;
}

class AutobusElectrico extends Transporte implements Electrico {
    mover(): void {
        console.log("El autobús eléctrico se mueve silenciosamente.");
    }
    cargarBateria(): void {
        console.log("Cargando batería del autobús eléctrico...");
    }
}

class Taxi extends Transporte implements Combustible {
    mover(): void {
        console.log("El taxi se mueve con motor de combustión.");
    }
    llenarTanque(): void {
        console.log("Llenando tanque de gasolina del taxi...");
    }
}

let bus = new AutobusElectrico();
bus.mover();
bus.cargarBateria();

let taxi = new Taxi();
taxi.mover();
taxi.llenarTanque();