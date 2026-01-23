interface IPersona {
    nombre: string;
    edad: number;
    presentarse(): string;
}

class Persona implements IPersona {
    nombre: string;
    edad: number;

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    presentarse(): string {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
    }
}

let persona1 = new Persona("Annette", 22);
console.log(persona1.presentarse());