type Poliza = { id: number; cliente: string; monto: number; fechaRenovacion: Date };
let polizas: Poliza[] = [];

function agregarPoliza(poliza: Poliza): void {
    polizas.push(poliza);
}

function renovarPoliza(id: number): void {
    setTimeout(() => {
        let poliza = polizas.find(p => p.id === id);
        if (poliza) {
            poliza.fechaRenovacion = new Date();
            console.log(`Póliza ${id} renovada para ${poliza.cliente}`);
        }
    }, 4000);
}

function mostrarPolizas(): void {
    console.log("Pólizas activas:", polizas);
}

// Ejemplo
agregarPoliza({ id: 1, cliente: "Carlos", monto: 5000, fechaRenovacion: new Date() });
mostrarPolizas();
renovarPoliza(1);