type Empleado = {
    nombre: string;
    salario: number;
};

function aumentarSalario(empleado: Empleado, porcentaje: number): number {
    empleado.salario += empleado.salario * (porcentaje / 100);
    return empleado.salario;
}

let empleado: Empleado = { nombre: "Ana", salario: 1000 };
console.log("Nuevo salario:", aumentarSalario(empleado, 10));