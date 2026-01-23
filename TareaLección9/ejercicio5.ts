type Cuenta = { propietario: string; saldo: number; activa: boolean };
let cuentas: Cuenta[] = [];

function agregarCuenta(cuenta: Cuenta): void {
    cuentas.push(cuenta);
}

function transferir(origen: Cuenta, destino: Cuenta, monto: number): void {
    setTimeout(() => {
        if (origen.activa && destino.activa && origen.saldo >= monto) {
            origen.saldo -= monto;
            destino.saldo += monto;
            console.log(`Transferencia de ${monto} realizada de ${origen.propietario} a ${destino.propietario}`);
        } else {
            console.log("Error en la transferencia.");
        }
    }, 8000);
}

function mostrarCuentas(): void {
    console.log("Cuentas:", cuentas);
}

// Ejemplo
let cuenta1 = { propietario: "Ana", saldo: 1000, activa: true };
let cuenta2 = { propietario: "Luis", saldo: 500, activa: true };
agregarCuenta(cuenta1);
agregarCuenta(cuenta2);
mostrarCuentas();
transferir(cuenta1, cuenta2, 200);