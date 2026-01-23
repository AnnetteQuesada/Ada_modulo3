class Maestro {
    protected nombre: string;
    protected materia: string;

    constructor(nombre: string, materia: string) {
        this.nombre = nombre;
        this.materia = materia;
    }

    enseñar(): void {
        console.log(`${this.nombre} está enseñando ${this.materia}.`);
    }
}

class MaestroMatematicas extends Maestro {
    constructor(nombre: string) {
        super(nombre, "Matemáticas");
    }

    enseñar(): void {
        console.log(`${this.nombre} está explicando álgebra y cálculo.`);
    }
}

let profe = new MaestroMatematicas("Carlos");
profe.enseñar();