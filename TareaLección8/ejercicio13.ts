class Empleado {
    private nombre: string;
    private salario: number;
    private departamento: string;

    constructor(nombre: string, salario: number, departamento: string) {
        this.nombre = nombre;
        this.salario = salario;
        this.departamento = departamento;
    }

    cambiarSalario(nuevoSalario: number): void {
        if (nuevoSalario < 0) {
            console.log("Error: El salario no puede ser negativo.");
            return;
        }
        this.salario = nuevoSalario;
        console.log(`Nuevo salario de ${this.nombre}: ${this.salario}`);
    }

    obtenerInfo(): void {
        console.log(`${this.nombre} - ${this.departamento} - $${this.salario}`);
    }
}

let empleado = new Empleado("Josh", 2000, "IT");
empleado.obtenerInfo();
empleado.cambiarSalario(-500); 