interface Beneficios {
    accederBeneficios(): void;
}

class Cliente {
    private nombre: string;
    private numeroHabitacion: number;

    constructor(nombre: string, numeroHabitacion: number) {
        this.nombre = nombre;
        this.numeroHabitacion = numeroHabitacion;
    }

    reservar(): void {
        console.log(`${this.nombre} reservó la habitación ${this.numeroHabitacion}.`);
    }
}

class ClientePremium extends Cliente implements Beneficios {
    reservar(): void {
        super.reservar();
        console.log("Acceso a spa y desayuno gratis.");
    }
    accederBeneficios(): void {
        console.log("Beneficios Premium: Spa y desayuno gratis.");
    }
}

class ClienteCorporativo extends Cliente implements Beneficios {
    reservar(): void {
        super.reservar();
        console.log("Acceso a salas de reuniones y descuentos.");
    }
    accederBeneficios(): void {
        console.log("Beneficios Corporativos: Salas de reuniones y descuentos.");
    }
}

let premium = new ClientePremium("Annette", 101);
premium.reservar();
premium.accederBeneficios();