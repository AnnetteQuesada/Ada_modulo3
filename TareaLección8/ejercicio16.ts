abstract class Empleado {
    abstract calcularSalario(): number;
}

class EmpleadoPorHora extends Empleado {
    constructor(private horas: number, private tarifa: number) { super(); }
    calcularSalario(): number {
        return this.horas * this.tarifa;
    }
}

class EmpleadoFijo extends Empleado {
    constructor(private salario: number) { super(); }
    calcularSalario(): number {
        return this.salario;
    }
}

let empleados: Empleado[] = [
    new EmpleadoPorHora(40, 10),
    new EmpleadoFijo(2000)
];

empleados.forEach(e => console.log("Salario:", e.calcularSalario()));