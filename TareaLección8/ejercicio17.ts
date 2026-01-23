class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(monto: number): void {
        if (monto > 0) this.saldo += monto;
    }

    retirar(monto: number): void {
        if (monto > 0 && monto <= this.saldo) this.saldo -= monto;
    }

    consultarSaldo(): number {
        return this.saldo;
    }
}

class CuentaAhorros extends CuentaBancaria {
    agregarInteres(porcentaje: number): void {
        let saldo = this.consultarSaldo();
        let interes = saldo * (porcentaje / 100);
        this.depositar(interes);
        console.log(`Interés agregado: ${interes}`);
    }
}

let cuenta = new CuentaAhorros(1000);
cuenta.agregarInteres(5);
console.log("Saldo final:", cuenta.consultarSaldo());