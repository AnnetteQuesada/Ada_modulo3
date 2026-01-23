function crearLibro(titulo: string, autor: string, paginas: number) {
    return { titulo, autor, paginas };
}

let libro1 = crearLibro("Cien años de soledad", "Gabriel García Márquez", 471);
let libro2 = crearLibro("El Principito", "Antoine de Saint-Exupéry", 96);

console.log("Libro 1:", libro1);
console.log("Libro 2:", libro2);