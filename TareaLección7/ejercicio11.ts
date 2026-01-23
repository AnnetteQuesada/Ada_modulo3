interface Empleado {
    trabajar(): void;
}

class Programador implements Empleado {
    trabajar(): void {
        console.log("Programador: implementando funcionalidades y corrigiendo bugs.");
    }
}

class Disenador implements Empleado {
    trabajar(): void {
        console.log("Diseñador: creando wireframes y mejorando la experiencia de usuario.");
    }
}

function iniciarJornada(e: Empleado): void {
    e.trabajar();
}

// Ejemplo de uso
const dev = new Programador();
const ux = new Disenador();

iniciarJornada(dev);
iniciarJornada(ux);