class Coche {
    public marca: string;
    public modelo: string;
    private precio: number;

    constructor(marca: string, modelo: string, precio: number) {
        this.marca = marca;
        this.modelo = modelo;
        this.precio = precio;
    }

    mostrarInfo(): void {
        console.log(`Coche: ${this.marca} ${this.modelo}`);
        // No mostramos precio directamente porque es privado
    }
}

let coche1 = new Coche("Toyota", "Corolla", 20000);
coche1.mostrarInfo();