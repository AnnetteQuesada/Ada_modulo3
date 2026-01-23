type Mueble = { id: number; nombre: string; precio: number };
let inventario: Mueble[] = [];

function agregarMueble(mueble: Mueble): void {
    inventario.push(mueble);
}

function actualizarPrecio(id: number, nuevoPrecio: number): void {
    setTimeout(() => {
        let mueble = inventario.find(m => m.id === id);
        if (mueble) {
            mueble.precio = nuevoPrecio;
            console.log(`Precio actualizado de ${mueble.nombre}: ${mueble.precio}`);
        }
    }, 3000);
}

function mostrarInventario(): void {
    console.log("Inventario:", inventario);
}

// Ejemplo
agregarMueble({ id: 1, nombre: "Silla", precio: 50 });
mostrarInventario();
actualizarPrecio(1, 75);