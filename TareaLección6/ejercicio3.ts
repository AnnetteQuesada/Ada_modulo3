interface Volador {
    volar(): void;
}

interface Transportable {
    transportar(): void;
}

class Avion implements Volador, Transportable {
    volar(): void {
        console.log("El avión está volando a gran altura.");
    }

    transportar(): void {
        console.log("El avión transporta pasajeros y carga.");
    }
}

let avion = new Avion();
avion.volar();
avion.transportar();