class Servicio {
    constructor(public nombre: string, public duracion: number, public precio: number) {}

    detalles(): void {
        console.log(`${this.nombre} - ${this.duracion} min - $${this.precio}`);
    }
}

class CorteDeCabello extends Servicio {
    constructor() {
        super("Corte de Cabello", 30, 15);
    }

    detalles(): void {
        console.log(`Servicio: ${this.nombre}, duración: ${this.duracion} minutos, precio: $${this.precio}`);
    }
}

class Manicura extends Servicio {
    constructor() {
        super("Manicura", 45, 25);
    }

    detalles(): void {
        console.log(`Servicio: ${this.nombre}, duración: ${this.duracion} minutos, precio: $${this.precio}`);
    }
}

class Cliente {
    constructor(public nombre: string) {}
}

class Reserva {
    private disponible: boolean = true;

    constructor(public cliente: Cliente, public servicio: Servicio, public hora: string) {}

    confirmar(): void {
        if (this.disponible) {
            console.log(`Reserva confirmada para ${this.cliente.nombre} a las ${this.hora}.`);
            this.servicio.detalles();
            this.disponible = false;
        } else {
            console.log("Este horario ya no está disponible.");
        }
    }
}

let cliente1 = new Cliente("John");
let servicio1 = new CorteDeCabello();
let reserva1 = new Reserva(cliente1, servicio1, "10:00 AM");

reserva1.confirmar();

let cliente2 = new Cliente("Luis");
let servicio2 = new Manicura();
let reserva2 = new Reserva(cliente2, servicio2, "11:00 AM");

reserva2.confirmar();