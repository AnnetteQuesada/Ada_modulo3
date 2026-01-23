interface Volador {
    volar(): void;
}

interface Nadador {
    nadar(): void;
}

class Pato implements Volador, Nadador {
    volar(): void {
        console.log("El pato vuela a baja altura sobre el lago.");
    }

    nadar(): void {
        console.log("El pato nada con sus patas palmeadas.");
    }
}

// Demostración de polimorfismo por interfaces
const pato = new Pato();
const comoVolador: Volador = pato;
const comoNadador: Nadador = pato;

comoVolador.volar();
comoNadador.nadar();