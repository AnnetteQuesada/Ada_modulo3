class Estudiante {
    nombre: string;
    edad: number;
    curso: string;

    constructor(nombre: string, edad: number, curso: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }

    mostrarInfo(): string {
        return `${this.nombre}, ${this.edad} años, curso: ${this.curso}`;
    }
}

class RegistroEstudiantes {
    estudiantes: Estudiante[] = [];

    agregar(estudiante: Estudiante): void {
        this.estudiantes.push(estudiante);
    }

    mostrarTodos(): void {
        this.estudiantes.forEach(e => console.log(e.mostrarInfo()));
    }
}

let registro = new RegistroEstudiantes();
registro.agregar(new Estudiante("Annette", 22, "Informática"));
registro.agregar(new Estudiante("Carlos", 20, "Matemáticas"));

registro.mostrarTodos();