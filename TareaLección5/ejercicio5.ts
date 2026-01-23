class Mariposa {
    nombre: string;
    color: string;

    constructor(nombre: string, color: string) {
        this.nombre = nombre;
        this.color = color;
    }

    volar(): void {
        console.log(`${this.nombre} de color ${this.color} está volando`);
    }
}

let mariposa1 = new Mariposa("Monarca", "naranja");
mariposa1.volar();