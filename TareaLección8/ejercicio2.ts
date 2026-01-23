abstract class Persona {
    constructor(public nombre: string) {}
    abstract presentarse(): void;
}

class Estudiante extends Persona {
    presentarse(): void {
        console.log(`Soy el estudiante ${this.nombre}.`);
    }
}

class Profesor extends Persona {
    presentarse(): void {
        console.log(`Soy el profesor ${this.nombre}.`);
    }
}

class Curso {
    estudiantes: Estudiante[] = [];
    profesor: Profesor;

    constructor(profesor: Profesor) {
        this.profesor = profesor;
    }

    agregarEstudiante(est: Estudiante): void {
        this.estudiantes.push(est);
    }

    mostrarCurso(): void {
        this.profesor.presentarse();
        this.estudiantes.forEach(e => e.presentarse());
    }
}

let curso = new Curso(new Profesor("Carlos"));
curso.agregarEstudiante(new Estudiante("Annette"));
curso.agregarEstudiante(new Estudiante("Luis"));
curso.mostrarCurso();