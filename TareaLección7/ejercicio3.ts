class Estudiante {
    private nombre: string;
    private edad: number;
    private calificaciones: number[] = [];

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    agregarCalificacion(calificacion: number): void {
        if (calificacion >= 0 && calificacion <= 100) {
            this.calificaciones.push(calificacion);
        } else {
            console.log("Error: Calificación inválida.");
        }
    }

    calcularPromedio(): void {
        if (this.calificaciones.length === 0) {
            console.log("No hay calificaciones registradas.");
            return;
        }
        let promedio = this.calificaciones.reduce((a, b) => a + b, 0) / this.calificaciones.length;
        console.log(`Promedio de ${this.nombre}: ${promedio}`);
    }
}

let estudiante = new Estudiante("Annette", 22);
estudiante.agregarCalificacion(95);
estudiante.agregarCalificacion(85);
estudiante.calcularPromedio();