class Animal {
    nombre: string;
    tipo: string;

    constructor(nombre: string, tipo: string) {
        this.nombre = nombre;
        this.tipo = tipo;
    }

    hacerSonido(): void {
        console.log(`${this.nombre} hace un sonido típico de un ${this.tipo}`);
    }
}

let perro = new Animal("Firulais", "perro");
perro.hacerSonido();