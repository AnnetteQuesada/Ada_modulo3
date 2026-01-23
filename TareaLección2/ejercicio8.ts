function calcularArea(figura: "circulo", radio: number): number;
function calcularArea(figura: "rectangulo", largo: number, ancho: number): number;
function calcularArea(figura: string, a: number, b?: number): number {
    if (figura === "circulo") {
        return Math.PI * a * a;
    } else if (figura === "rectangulo" && b !== undefined) {
        return a * b;
    }
    throw new Error("Figura no válida");
}

console.log("Área círculo:", calcularArea("circulo", 5));
console.log("Área rectángulo:", calcularArea("rectangulo", 10, 4));