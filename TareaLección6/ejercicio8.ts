interface Usuario {
    nombre: string;
    edad?: number;
    readonly id: number;
}

class UsuarioConcreto implements Usuario {
    nombre: string;
    id: number;
    edad?: number;

    constructor(nombre: string, id: number, edad?: number) {
        this.nombre = nombre;
        this.id = id;
        this.edad = edad;
    }
}

let usuario = new UsuarioConcreto("Annette", 1, 22);
console.log(usuario);

