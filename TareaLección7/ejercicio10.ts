abstract class DispositivoElectronico {
    abstract encender(): void;
    abstract apagar(): void;

    // Método concreto común
    estado(estaEncendido: boolean): void {
        console.log(estaEncendido ? "Dispositivo encendido." : "Dispositivo apagado.");
    }
}

class Televisor extends DispositivoElectronico {
    private encendido = false;

    encender(): void {
        this.encendido = true;
        console.log("Televisor encendido.");
        this.estado(this.encendido);
    }

    apagar(): void {
        this.encendido = false;
        console.log("Televisor apagado.");
        this.estado(this.encendido);
    }
}

class Radio extends DispositivoElectronico {
    private encendido = false;

    encender(): void {
        this.encendido = true;
        console.log("Radio encendida.");
        this.estado(this.encendido);
    }

    apagar(): void {
        this.encendido = false;
        console.log("Radio apagada.");
        this.estado(this.encendido);
    }
}

// Ejemplo de uso
const tv = new Televisor();
tv.encender();
tv.apagar();

const radio = new Radio();
radio.encender();
radio.apagar();