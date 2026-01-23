class Libro {
    private titulo: string;
    private autor: string;
    private anioPublicacion: number;
    private disponible: boolean = true;

    constructor(titulo: string, autor: string, anioPublicacion: number) {
        this.titulo = titulo;
        this.autor = autor;
        this.anioPublicacion = anioPublicacion;
    }

    prestar(): void {
        if (this.disponible) {
            this.disponible = false;
            console.log(`El libro "${this.titulo}" ha sido prestado.`);
        } else {
            console.log(`El libro "${this.titulo}" no está disponible.`);
        }
    }

    devolver(): void {
        if (!this.disponible) {
            this.disponible = true;
            console.log(`El libro "${this.titulo}" ha sido devuelto.`);
        } else {
            console.log(`El libro "${this.titulo}" ya estaba disponible.`);
        }
    }
}

let libro = new Libro("1984", "George Orwell", 1949);
libro.prestar();
libro.devolver();