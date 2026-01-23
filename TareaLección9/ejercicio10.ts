class Producto {
    constructor(public nombre: string, public precio: number, public categoria: string) {}
    detalles(): void {
        console.log(`${this.nombre} - ${this.categoria} - $${this.precio}`);
    }
}

class Inventario {
    productos: Producto[] = [];

    agregar(p: Producto): void { this.productos.push(p); }
    eliminar(nombre: string): void { this.productos = this.productos.filter(p => p.nombre !== nombre); }
    buscarPorCategoria(cat: string): void {
        this.productos.filter(p => p.categoria === cat).forEach(p => p.detalles());
    }
}

let inventarioBelleza = new Inventario();
inventarioBelleza.agregar(new Producto("Labial", 20, "Cosmetico"));
inventarioBelleza.agregar(new Producto("Shampoo", 15, "TratamientoCapilar"));
inventarioBelleza.buscarPorCategoria("Cosmetico");