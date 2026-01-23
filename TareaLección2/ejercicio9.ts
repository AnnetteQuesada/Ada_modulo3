let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    encendido: false
};

function encenderCoche(c: { marca: string; modelo: string; encendido: boolean }): void {
    c.encendido = true;
}

console.log("Estado inicial:", coche);
encenderCoche(coche);
console.log("Estado después de encender:", coche);