abstract class Publicacion {
    constructor(public titulo: string) {}
    abstract info(): void;
}

class Libro extends Publicacion {
    info(): void {
        console.log(`Libro: ${this.titulo}`);
    }
}

class Revista extends Publicacion {
    info(): void {
        console.log(`Revista: ${this.titulo}`);
    }
}

class Biblioteca {
    publicaciones: Publicacion[] = [];

    prestar(pub: Publicacion): void {
        console.log(`Prestando: ${pub.titulo}`);
    }

    agregar(pub: Publicacion): void {
        this.publicaciones.push(pub);
    }
}

let biblioteca = new Biblioteca();
let libro1 = new Libro("1984");
let revista1 = new Revista("National Geographic");

biblioteca.agregar(libro1);
biblioteca.agregar(revista1);
biblioteca.prestar(libro1);