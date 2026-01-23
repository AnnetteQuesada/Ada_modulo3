let valor: unknown;

valor = 42;
if (typeof valor === "number") {
    console.log("Número:", valor);
}

valor = "Hola mundo";
if (typeof valor === "string") {
    console.log("Cadena:", valor);
}