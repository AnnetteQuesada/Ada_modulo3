interface BeneficiosLaborales {
    calcularBeneficios(): number;
}

class Empleado {
    protected nombre: string;
    protected salario: number;

    constructor(nombre: string, salario: number) {
        this.nombre = nombre;
        this.salario = salario;
    }

    calcularSalario(): number {
        return this.salario;
    }
}

class EmpleadoTiempoCompleto extends Empleado implements BeneficiosLaborales {
    calcularSalario(): number {
        return this.salario;
    }
    calcularBeneficios(): number {
        return this.salario * 0.2;
    }
}

class EmpleadoMedioTiempo extends Empleado {
    horas: number;
    constructor(nombre: string, salario: number, horas: number) {
        super(nombre, salario);
        this.horas = horas;
    }
    calcularSalario(): number {
        return this.salario * this.horas;
    }
}

let full = new EmpleadoTiempoCompleto("Carlos", 2000);
console.log("Salario:", full.calcularSalario(), "Beneficios:", full.calcularBeneficios());