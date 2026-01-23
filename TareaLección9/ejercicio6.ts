class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    consultarSaldo(): number {
        return this.saldo;
    }

    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
        } else {
            console.log("Monto inválido.");
        }
    }
}

let cuenta = new CuentaBancaria(100);
cuenta.depositar(50);
console.log("Saldo:", cuenta.consultarSaldo());