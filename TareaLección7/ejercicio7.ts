class Calculadora {
    sumar(a: number, b: number): number;
    sumar(a: number, b: number, c: number): number;
    sumar(a: string, b: string): string;
    sumar(a: any, b: any, c?: any): any {
        if (typeof a === "string" && typeof b === "string") {
            return a + b;
        }
        if (c !== undefined) {
            return a + b + c;
        }
        return a + b;
    }
}

let calc = new Calculadora();
console.log(calc.sumar(2, 3));
console.log(calc.sumar(2, 3, 4));
console.log(calc.sumar("Hola ", "Mundo"));