function crearPersona(nombre: string, edad: number, pais: string) {
    return { nombre, edad, pais };
}

let persona = crearPersona("John", 22, "Costa Rica");
console.log("Persona creada:", persona);