interface Envio {
    calcularEnvio(): number;
}

class ProductoBase {
    constructor(public nombre: string, public precio: number) {}
    detallesProducto(): void {
        console.log(`Producto: ${this.nombre}, Precio: ${this.precio}`);
    }
}

class Electronico extends ProductoBase implements Envio {
    detallesProducto(): void {
        console.log(`Electrónico: ${this.nombre}, Precio: ${this.precio}`);
    }
    calcularEnvio(): number {
        return this.precio * 0.1;
    }
}

class Ropa extends ProductoBase {
    detallesProducto(): void {
        console.log(`Ropa: ${this.nombre}, Precio: ${this.precio}`);
    }
}

let laptop = new Electronico("Laptop", 1000);
laptop.detallesProducto();
console.log("Costo de envío:", laptop.calcularEnvio());