class Banco {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial >= 0 ? saldoInicial : 0;
        if (saldoInicial < 0) {
            console.log("Aviso: El saldo inicial no puede ser negativo. Se establece en 0.");
        }
    }

    public consultarSaldo(): number {
        return this.saldo;
    }

    public depositar(cantidad: number): void {
        if (cantidad > 0) {
            this.saldo += cantidad;
            console.log(`Depósito de ${cantidad}. Saldo actual: ${this.saldo}`);
        } else {
            console.log("Error: La cantidad a depositar debe ser positiva.");
        }
    }

    public retirar(cantidad: number): void {
        if (cantidad <= 0) {
            console.log("Error: La cantidad a retirar debe ser positiva.");
            return;
        }
        if (cantidad > this.saldo) {
            console.log("Error: Fondos insuficientes.");
            return;
        }
        this.saldo -= cantidad;
        console.log(`Retiro de ${cantidad}. Saldo actual: ${this.saldo}`);
    }
}

// Ejemplo de uso
const banco = new Banco(1000);
banco.depositar(250);
banco.retirar(400);
console.log("Saldo final:", banco.consultarSaldo());