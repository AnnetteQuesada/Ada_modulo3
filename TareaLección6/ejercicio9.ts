interface PagoOnline {
    procesarPago(): void;
}

abstract class Pago {
    validarMonto(monto: number): boolean {
        return monto > 0;
    }

    abstract completarPago(monto: number): void;
}

class PagoConTarjeta extends Pago implements PagoOnline {
    procesarPago(): void {
        console.log("Procesando pago en línea con tarjeta...");
    }

    completarPago(monto: number): void {
        if (this.validarMonto(monto)) {
            console.log(`Pago de ${monto} completado con tarjeta.`);
        } else {
            console.log("Monto inválido.");
        }
    }
}

let pago = new PagoConTarjeta();
pago.procesarPago();
pago.completarPago(100);