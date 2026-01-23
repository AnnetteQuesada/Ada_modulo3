function filtrarElementos<T>(arr: (number | string | boolean)[]): string[] {
    let resultado: string[] = [];
    for (let elemento of arr) {
        if (typeof elemento === "string") {
            resultado.push((elemento as string).toUpperCase()); // usando aserción
        }
    }
    return resultado;
}

let mezcla = [1, "Hola", true, "Mundo", 42];
console.log("Strings filtrados:", filtrarElementos(mezcla));