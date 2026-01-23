class Cliente {
    constructor(public nombre: string, public cuenta: CuentaBancaria) {}

    depositar(monto: number): void {
        this.cuenta.depositar(monto);
        console.log(`${this.nombre} depositó ${monto}.`);
    }

    retirar(monto: number): void {
        this.cuenta.retirar(monto);
        console.log(`${this.nombre} retiró ${monto}.`);
    }
}

class ClienteVIP extends Cliente {
    retirar(monto: number): void {
        this.cuenta.retirar(monto);
        console.log(`Cliente VIP ${this.nombre} retiró ${monto} sin comisión.`);
    }
}

let clienteNormal = new Cliente("Luis", new CuentaBancaria(500));
let clienteVIP = new ClienteVIP("John", new Cuenta