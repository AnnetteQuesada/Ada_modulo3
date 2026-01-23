type Libro = {
    titulo: string;
    autor: string;
};

function listarLibros(libros: Libro[]): void {
    libros.forEach(libro => {
        console.log(`Título: ${libro.titulo}, Autor: ${libro.autor}`);
    });
}

let biblioteca: Libro[] = [
    { titulo: "1984", autor: "George Orwell" },
    { titulo: "Don Quijote", autor: "Miguel de Cervantes" },
    { titulo: "La Odisea", autor: "Homero" }
];

listarLibros(biblioteca);