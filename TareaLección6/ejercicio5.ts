class Compania {
    private nombreCompania: string;
    protected ingresosAnuales: number;

    constructor(nombreCompania: string, ingresosAnuales: number) {
        this.nombreCompania = nombreCompania;
        this.ingresosAnuales = ingresosAnuales;
    }
}

class EmpresaTecnologia extends Compania {
    calcularIngresosDobles(): number {
        return this.ingresosAnuales * 2;
    }
}

let empresa = new EmpresaTecnologia("TechCorp", 500000);
console.log("Ingresos dobles:", empresa.calcularIngresosDobles());