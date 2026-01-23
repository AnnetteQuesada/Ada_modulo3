class Coche {
    private marca: string;
    private modelo: string;
    private anio: number;
    private kilometraje: number;

    constructor(marca: string, modelo: string, anio: number, kilometraje: number = 0) {
        if (anio < 1886) {
            console.log("Error: El año no puede ser menor que 1886.");
            anio = 1886;
        }
        if (kilometraje < 0) {
            console.log("Error: El kilometraje no puede ser negativo.");
            kilometraje = 0;
        }
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
        this.kilometraje = kilometraje;
    }

    encender(): void {
        console.log(`${this.marca} ${this.modelo} encendido.`);
    }

    viajar(distancia: number): void {
        if (distancia > 0) {
            this.kilometraje += distancia;
            console.log(`Has viajado ${distancia} km. Kilometraje total: ${this.kilometraje}`);
        } else {
            console.log("Error: La distancia debe ser positiva.");
        }
    }
}

let coche = new Coche("Toyota", "Corolla", 2020);
coche.encender();
coche.viajar(50);