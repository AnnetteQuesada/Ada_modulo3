class AnimalBase {
    nombre: string;
    tipo: string;

    constructor(nombre: string, tipo: string) {
        this.nombre = nombre;
        this.tipo = tipo;
    }

    info(): string {
        return `${this.nombre} es un ${this.tipo}`;
    }
}

class Mascota extends AnimalBase {
    dueño: string;

    constructor(nombre: string, tipo: string, dueño: string) {
        super(nombre, tipo);
        this.dueño = dueño;
    }

    info(): string {
        return `${super.info()} y su dueño es ${this.dueño}`;
    }
}

class MascotaExotica extends AnimalBase {
    habitat: string;

    constructor(nombre: string, tipo: string, habitat: string) {
        super(nombre, tipo);
        this.habitat = habitat;
    }

    info(): string {
        return `${super.info()} y vive en ${this.habitat}`;
    }
}

let gato = new Mascota("Michi", "gato", "Annette");
let loro = new MascotaExotica("Loro Azul", "ave", "selva tropical");

console.log(gato.info());
console.log(loro.info());