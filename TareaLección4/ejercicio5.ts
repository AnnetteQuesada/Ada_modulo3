let valor: any = "123";

// Aserción doble: primero a unknown, luego a number
let numero: number = (valor as unknown) as number;

console.log("Valor convertido a número:", numero);