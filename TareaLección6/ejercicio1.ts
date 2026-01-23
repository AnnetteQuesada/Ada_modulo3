class Torta {
    nombre: string;
    tipo: string;

    constructor(nombre: string, tipo: string) {
        this.nombre = nombre;
        this.tipo = tipo;
    }

    hacerDescripcion(): string {
        return `Soy una torta llamada ${this.nombre}, de tipo ${this.tipo}.`;
    }
}

class TortaDeChocolate extends Torta {
    constructor(nombre: string) {
        super(nombre, "Chocolate");
    }

    hacerDescripcion(): string {
        return "Soy una torta de chocolate, deliciosa y suave.";
    }
}

let torta = new TortaDeChocolate("Delicia");
console.log(torta.hacerDescripcion());