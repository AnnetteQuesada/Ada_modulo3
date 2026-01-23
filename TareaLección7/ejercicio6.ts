class Producto {
    private _nombre: string;
    private _precio!: number;
    private _cantidad!: number;

    constructor(nombre: string, precio: number, cantidad: number) {
        this._nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    get nombre(): string {
        return this._nombre;
    }

    get precio(): number {
        return this._precio;
    }

    set precio(value: number) {
        if (value >= 0) {
            this._precio = value;
        } else {
            console.log("Error: El precio no puede ser negativo.");
        }
    }

    get cantidad(): number {
        return this._cantidad;
    }

    set cantidad(value: number) {
        if (value >= 0) {
            this._cantidad = value;
        } else {
            console.log("Error: La cantidad no puede ser negativa.");
        }
    }
}

let producto = new Producto("Manzana", 1, 10);
console.log(producto.nombre, producto.precio, producto.cantidad);