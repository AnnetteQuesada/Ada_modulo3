interface EntidadMovible {
    moverse(): void;
}

class Personaje implements EntidadMovible {
    nombre: string;
    constructor(nombre: string) {
        this.nombre = nombre;
    }
    moverse(): void {
        console.log(`${this.nombre} se mueve.`);
    }
}

class PacMan extends Personaje {
    moverse(): void {
        console.log("Pac-Man se mueve comiendo puntos.");
    }
}

class Fantasma extends Personaje {
    moverse(): void {
        console.log("Fantasma se mueve persiguiendo a Pac-Man.");
    }
}

let personajes: Personaje[] = [new PacMan("Pac-Man"), new Fantasma("Blinky")];
personajes.forEach(p => p.moverse());