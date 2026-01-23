function saludar(nombre: string, saludo?: string): string {
    return `${saludo ?? "Hola"}, ${nombre}`;
}

console.log(saludar("Annette"));
console.log(saludar("Annette", "Buenos días"));