abstract class Producto {
    constructor(public nombre: string, public precio: number) {}
    abstract detalles(): void;
}

class Electronico extends Producto {
    detalles(): void {
        console.log(`Electrónico: ${this.nombre}, Precio: ${this.precio}`);
    }
}

class Alimento extends Producto {
    detalles(): void {
        console.log(`Alimento: ${this.nombre}, Precio: ${this.precio}`);
    }
}

class OrdenCompra {
    productos: Producto[] = [];

    agregarProducto(p: Producto): void {
        this.productos.push(p);
    }

    mostrarOrden(): void {
        this.productos.forEach(p => p.detalles());
    }
}

let orden = new OrdenCompra();
orden.agregarProducto(new Electronico("Laptop", 1200));
orden.agregarProducto(new Alimento("Manzana", 2));
orden.mostrarOrden();